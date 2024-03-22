import colors from "colors";
import WebSocket from 'ws';
import EventEmitter from 'events';
import { createServer } from "http";
import { Server } from "socket.io";
import { v4 as uuidv4 } from 'uuid';
let config = {
	ws: 'wcs.globalforce.io/',
	network: 'TestNet',
	domain: 'dev.globalforce.io',
	relayID: false,
	pass: false,
	WSRelay: false,
	relayTimeout: 30,
	relayLastConnect: 0
}

const httpServer = createServer();
const io = new Server(httpServer, {
	path: '/wss/',
	allowEIO3: true,
	connectionStateRecovery: {
		// the backup duration of the sessions and the packets
		maxDisconnectionDuration: 2 * 60 * 1000,
		// whether to skip middlewares upon successful recovery
		skipMiddlewares: true,
	},
	cors: {
		origin: '*',
		methods: ["GET", "POST"],
	}
});
io.engine.on('headers', (headers, req) => {
    headers['Access-Control-Allow-Origin'] = 'http://127.0.0.1'
    headers['Access-Control-Allow-Headers'] = 'origin, x-requested-with, content-type'
    headers['Access-Control-Allow-Methodsn'] = 'PUT, GET, POST, DELETE, OPTIONS'
})

io.use(async (ws, next) => {
	ws.data.walletID = false;
	ws.data.query_id = uuidv4();
	next();
});
io.on('connection', (ws) => {
	console.log('RelayIO connection', ws.id, ws.data.walletID);
	if(config.WSRelay == false && config.relayID != false ){
		ws.emit('ws_disconnect', { relayID: config.relayID });
	}else if(config.WSRelay == false && config.relayID == false ){
		ws.emit('ws_fire', {});
	}else{
		ws.emit('ws_connect', { relayID: config.relayID });
	}
	ws.on('disconnect', () => {
		console.log('RelayIO disconnect', ws.id, ws.data.walletID);
	});
	ws.on('create_wallet', () => {
		console.log('RelayIO create_wallet', ws.id, ws.data.walletID);
		createWallet(uuidv4())
	});
	wsEvent.on('createWallet', (result) => {
		ws.emit('created_wallet', result)
	})
	wsEvent.on('walletConnect', (result) => {
		ws.emit('connect_wallet', result)
	})
	wsEvent.on('walletDisconnect', (result) => {
		ws.emit('disconnect_wallet', result)
	})
	ws.on('action_wallet', (event) => {
		console.log('RelayIO action_wallet', ws.id, ws.data.walletID, event);
		actionWallet(uuidv4(), event.id, event.action)
	});
});
io.listen(12400);
/*
import fs from 'fs';
createServer(function (request, response) {
	fs.readFile('./test/index.html',function (err, data){
		response.setHeader('UserId', 12);
        response.writeHead(200);
        response.write(data);
        response.end();
    });
}).listen(3000);
*/
class wsEvents extends EventEmitter {
	constructor() {
		super()
	}
	createWallet(result) {
		this.emit('createWallet', result)
	}
	actionWallet(result) {
		this.emit('actionWallet', result)
	}
	relayConnect() {
		this.emit('relayConnect', {})
		io.sockets.emit('ws_connect', { relayID: config.relayID });
	}
	relayDisconnect() {
		config.WSRelay = false;
		this.emit('relayDisconnect', {})
		io.sockets.emit('ws_disconnect', { relayID: config.relayID });
	}
	relayFire(now) {
		if(config.relayLastConnect > 0){
			if((now - config.relayLastConnect) > config.relayTimeout){
				config.WSRelay = false;
				config.pass = false;
				config.relayID = false;
				this.emit('relayFire', {})
				io.sockets.emit('ws_fire', {});
			}
		}
	}
	walletConnect(result) {
		this.emit('walletConnect', result)
	}
	walletDisconnect(result) {
		this.emit('walletDisconnect', result)
	}
}
const wsEvent = new wsEvents();

/*
	после соединения фронта с сокетом, приходит уведомление о статусе relay соединения
	
	бек, сокет, function relayConnect
		ws_connect
			{}
			запретить отправку сообщений в сокет. релай сервер недоступен. сменить статус иконки соединения
	бек, сокет, function relayConnect
		ws_disconnect
			{}
			возобновить отправку сообщений в сокет. релай сервер доступен. сменить статус иконки соединения
1. Фронтенд хочет подключить кошелек и отправляет запрос на бекенд
	фронт, сокет
		create_wallet
			{}
+2. Бекенд делает запрос на relay сервер с просьбой выделить место для кошелька
	бек, function createWallet
+3. Выделив место relay отдает id кошелька по которому кошелек может подключиться к дапу
	бек, function createWallet
			{
			  result: {
				id: 'fe128fab-e239-4210-bf55-e7e586351a47',
				relayID: '39c25282-510b-4220-9347-5b16cb314043'
			  }
			}
4. бекенд передает фронтенду id кошелка и id relay для формирования ссылки по которой откроется приложение. (Бекенду уже на этом этапе важно связать id кошелка и фронтенд, что потом по id кошелька отправлять сообщения на нужный фронтенд)
	бек, сокет function createWallet
		created_wallet
			{
			  result: {
				id: 'fe128fab-e239-4210-bf55-e7e586351a47',
				relayID: '39c25282-510b-4220-9347-5b16cb314043'
			  }
			}
		на фронте сделать ссылку, и создать кркод
		globalforcewallet://globalforce.io/app/relay?relayID=39c25282-510b-4220-9347-5b16cb314043&network=TestNet&walletID=fe128fab-e239-4210-bf55-e7e586351a47
5. отсканировав qr код в котором ссылка на открытие приложения или же нажав на кнопку соединиться с сайтом открывается приложение 
	фронт
6. кошелек соединяется с relay сервером 
	
7. relay сервер сообщает бекенду дапа что новый кошелек прибыл и его wallet id такой то
	бек, function walletConnect
8. бекенд найдя фронтенд по wallet id сообщает ему что кошелек подлючен
	бек, сокет function walletConnect
		connect_wallet
			{
			  result: {
				id: 'fe128fab-e239-4210-bf55-e7e586351a47'
			  }
			}
	также, для рассоединения кошелька
	бек, сокет function walletDisconnect
		disconnect_wallet
			{
			  result: {
				id: 'fe128fab-e239-4210-bf55-e7e586351a47'
			  }
			}
*/

export const initRelay = () => {
	//CONNECTING OPEN CLOSING CLOSED
	var now = Math.round(+new Date() / 1000);
	if(config.WSRelay !== false && config.WSRelay.readyState !== WebSocket.CLOSED && config.WSRelay.readyState !== WebSocket.CLOSING){
		config.relayLastConnect = now;
		return { result: 'Connected' };
	}
	console.log('initRelay', now, config.relayLastConnect, config.WSRelay, config.WSRelay.readyState);
	wsEvent.relayFire(now);
	var url = 'wss://'+config.ws+'ws?type=dapp&network='+config.network;
	if(config.relayID && config.pass){
		url += '&relayID='+config.relayID+'&pass='+config.pass
	}
	console.log('initRelay url:', url);
	config.WSRelay = new WebSocket(url);
	config.WSRelay.once('open', () => {
		console.log('Connected to WSRelay');
	});
	config.WSRelay.once('close', () => {
		console.log('Disconnected from WSRelay');
		wsEvent.relayDisconnect();
	});
	config.WSRelay.once('error', (error) => {
		console.log('Disconnected with error from WSRelay', error);
		wsEvent.relayDisconnect();
	  });
	try{
		config.WSRelay.on('message', (message) => {
			try{
				var data = JSON.parse(message)
				if(data.Error != ''){
					console.log('WSRelay initRelay Error', data);
				}
				
				const query_id = data.query_id;
				if(data.from == 'RelayServer' && data.to == 'DappClient'){
					if(data.message.action == 'DappConnected' && data.message.args.DappPass){
						console.log('WSRelay initRelay', data);
						config.relayID = data.id;
						config.pass = data.message.args.DappPass;
						wsEvent.relayConnect();
					}
					
					if(data.Error != '' && data.message.action == 'CreateWalletID' && data.message.args.WalletId){
						wsEvent.createWallet({ query_id, error: true, message: data.Error });
					}else if(data.message.action == 'CreateWalletID' && data.message.args.WalletId){
						wsEvent.createWallet({ query_id, result: { id: data.message.args.WalletId, relayID: config.relayID } });
					}
					
					if(data.Error != '' && data.message.action == 'transaction' && data.id){
						wsEvent.actionWallet({ query_id, error: true, message: data.Error, id: data.id });
					}else if(data.message.action == 'transaction' && data.id){
						wsEvent.actionWallet({ query_id, result: { id: data.id, result: data.message } });
					}
					
					if(data.Error != '' && data.message.action == 'WalletConnected' && data.message.args.WalletId){
						wsEvent.walletConnect({ query_id, error: true, message: data.Error, id: data.message.args.WalletId });
					}else if(data.message.action == 'WalletConnected' && data.message.args.WalletId){
						wsEvent.walletConnect({ query_id, result: { id: data.message.args.WalletId } });
					}
					
					if(data.Error != '' && data.message.action == 'WalletDisconnected' && data.message.args.WalletId){
						wsEvent.walletDisconnect({ query_id, error: true, message: data.Error, id: data.message.args.WalletId });
					}else if(data.message.action == 'WalletDisconnected' && data.message.args.WalletId){
						wsEvent.walletDisconnect({ query_id, result: { id: data.message.args.WalletId } });
					}
					
					if(data.Error != '' && data.message.action == 'WalletDisconnected' && data.message.args.WalletId){
						wsEvent.walletDisconnect({ query_id, error: true, message: data.Error, id: data.message.args.WalletId });
					}else if(data.message.action == 'WalletDisconnected' && data.message.args.WalletId){
						wsEvent.walletDisconnect({ query_id, result: { id: data.message.args.WalletId } });
					}
				}
				
				if(data.from == 'WalletClient' && data.to == 'DappClient'){
					if(data.Error != '' && data.message.action == 'transaction' && data.id){
						wsEvent.actionWallet({ query_id, error: true, message: data.Error, id: data.id });
					}else if(data.message.action == 'transaction' && data.id){
						wsEvent.actionWallet({ query_id, result: { id: data.id, result: data.message } });
					}
				}
			}catch(e){
				console.log('WSRelay initRelay catch', e.message);
				wsEvent.relayDisconnect();
			}
		});
	}catch(e){
		console.log('WSRelay initRelay error', e.message);
		wsEvent.relayDisconnect();
	}
};

const createWallet = async (query_id) => {
	try{
		config.WSRelay.send(JSON.stringify(
			{
				query_id,
				id: config.relayID, to: "RelayServer",
				message:{
					action: "CreateWalletID",
					args: {}
				}
			}
		));
		return await new Promise((resolve, reject) => {
			wsEvent.once('createWallet', (result) => {
				console.log('createWallet func', result)
				resolve( result );
			})
		});
	}catch(e){
		console.log('createWallet func catch', e.message);
		return { error: 'Fail create wallet' };
	}
};

const actionWallet = async (query_id, walletId, action) => {
	try{
		config.WSRelay.send(JSON.stringify({
			query_id,
			id: walletId, to: "WalletClient",
			message: {
				action: "transaction",
				status: "request",
				args: action,
				result: {}
			}
		}));
		return await new Promise((resolve, reject) => {
			wsEvent.once('actionWallet', (result) => {
				console.log('actionWallet wsEvent', result)
				resolve( result );
			})
		});
	}catch(e){
		console.log('actionWallet catch backend', e.message);
		return { error: 'Fail execute action' };
	}
};