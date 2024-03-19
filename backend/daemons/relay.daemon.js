import colors from "colors";
import WebSocket from 'ws';
import EventEmitter from 'events';
import { createServer } from "http";
import { Server } from "socket.io";

let config = {
	ws: '212.8.252.205:6970/',
	network: 'TestNet',
	domain: 'dev.globalforce.io',
	relayID: false,
	pass: false,
	WSRelay: false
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
	ws.data.walletID = 20240000507;
	next();
});
io.on('connection', (ws) => {
	console.log('RelayIO connection', ws.id, ws.data.walletID);
	if(config.WSRelay == false){
		ws.emit('ws_disconnect', {});
	}else{
		ws.emit('ws_connect', {});
	}
	ws.on('disconnect', () => {
		console.log('RelayIO disconnect', ws.id, ws.data.walletID);
	});
	ws.on('create_wallet', () => {
		console.log('RelayIO create_wallet', ws.id, ws.data.walletID);
		createWallet()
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
		actionWallet(event.id, event.action)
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
		io.sockets.emit('ws_connect', {});
	}
	relayDisconnect() {
		config.WSRelay = false;
		this.emit('relayDisconnect', {})
		io.sockets.emit('ws_disconnect', {});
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
	if(config.WSRelay !== false && config.WSRelay.readyState !== WebSocket.CLOSED && config.WSRelay.readyState !== WebSocket.CLOSING){
		return { result: 'Connected' };
	}
	console.log('initRelay', config.WSRelay, config.WSRelay.readyState);
	var url = 'ws://'+config.ws+'ws?type=dapp&network='+config.network;
	url = 'wss://automatic-system-rp6jjvvqv75cxpvq-6970.app.github.dev/'+ 'ws?type=dapp&network='+config.network;
	if(config.relayID && config.pass){
		url += '&relayID='+config.relayID+'&pass='+config.pass
	}
	console.log('initRelay url:', url);
	try
	{
	config.WSRelay = new WebSocket(url,[],
		{
			headers:
			{
				'Cookie':".Tunnels.Relay.WebForwarding.Cookies=CfDJ8Pjr1fvz4XtAuncu_xvzDVLtLtjhvoNszdEBzePKXezwucQE3moHmA92leia1J4PjAcAyEaZFxsdoOobAtY3V4xUlumVWMWihgEKg2s3bV3Iy5iODtZpxpm0a64SBkTlZU0VkFi_uoDzxvKVFms1-DL-dMVVbkO0ikQo2P9yn_o03RSzp9eWel0FzLfD3_u7fm07OsDCYdKgryIXb6YwM4VAwdJRfAqa24J9JRCwhL4i5LDJJchfpPiGyEBuAbqY_u_rdnlaUlBTf_aWCxUaP6jEfoyfBGCT8L0oKzGGwso3rSEeu-7gEQHRQICFqJfJs9PMKnaN9hMH-9JMx_QXSCadpt_efSnV3wlG6hPeXE6PSHfHfxcLAa4OZvjk5TyRD1_5lPw7JOzzrtXfzlWmmMxpPYUeshVG1_R_l06lLStbWUexqSWm42kC3Bm7LKSaWvUA6Bk0atn3uSBaxCY6S29ZEexx7dkhjEOj7vd_0RmvhvFJryUHRNPAd6nEeRvsGPOH9L7FKSWB9yOE7aTj4L5YxNd4daOKOWc-IX6fvZVDBZEK-uvX-LY4EsGCHMzZJR_qg-48dHYVrvRrLm2pSXczKj3hgsCgSuDZ9AI7YXjcJx8GfWFWFowm4jG5l7gB1D8SWptxomY1GeIYKCJ1Loo9wmpP4ZF9JCdhixG_oSKlTFNZGSRi9WeThlkMj5hUrLpnUaGZDtiomrAUcAZi6V9P1iHGdINa-2-KcM2jKzw-RADF7097hZgtqXg48NhEaMFnYxF45T1yXi0woxb2Y7NBbuJ3HINetiBuqtzX5aMMZUZWQ4CKhfsi_UwxEk6XkPpQ5kSldjFI-7Jls-BQhsZbAcbdqQ87RnXHCR15VBKrPInbmjy3115C6PmWUGaYIkQsFvATF9WJ6tFXUcaS0QswFmhatMRtBTzePPXJO_8jiupd7FQ5_hG2VtOLOgYcDEACuI1McNzX1Y7k-WVKaUIcBotTpzzZI440y6pgjQqYpqByECZnrK9psag3zjxxs8NIxcwvau_aCEwilrkchb7DIr3N0My46oop4oFiXVvapngz77Uu6_ATOhGBjNiju4Fm5cibuK6XmTnc1Hk6pmiPALfX169Y_0BiDe4mtL6VFtCSGFsNANIFWtk7V6oN1CzJsyCcdwKeE5MQGGIxNrhcE1twBkGgcV1B2XjscZFlpi8FSF1tmUEzbKqnToR7TGJt4JaJ6x4287NUpVCVaChpf8uGXEfUPiwBHYwgirIVcN3nwMPOQHbMnCwjMep4vDeBFKazzB6yJDKZu1RwdAD50w6o4X2Ce7Oo0zvt8dkS7jMHThw1KlwcMBeVHsvq_zDuYmsugdMKomqbGfdVLJQFvhDPRcMskqlC26_J_oJblqATnH27c9-kvViXg-qHkG47TgL1d0Dzml5JPpqiZYTfdOHsbaeIz9WaBroWcPib6EBr-jTDKM460kYN2bAbF6EWDcWk2Nfr3DvI7XufOEBmozHkVjjrMYA7MkkbmWn-NSBbMLAbmIZJkBnDR0CB4Ri5ZKa093ZFqSAlL_K9j8-4-JROhcYPOTpoU6sa-X3HG0LN05Q-eccoCPLoPMNB7V-W1Cgc894JJOvhCDk2eBA; path=/; secure; samesite=lax"
			}
		});
	}
	catch(e){
		console.log('WSRelay initRelay catch', e.message);
	}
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
				/*
				{"id":"0d96c39b-c176-4797-8650-30f0abf8b8dc","from":"RelayServer","to":"DappClient",
				"message":{"action":"DappConnected","args":{"DappPass":"VXPYATYVDEYB"}},"Error":""}
				*/
				var data = JSON.parse(message)
				if(data.Error){
					console.log('WSRelay initRelay Error', data);
				}
				
				if(data.from == 'RelayServer' && data.to == 'DappClient'){
					if(data.message.action == 'DappConnected' && data.message.args.DappPass){
						console.log('WSRelay initRelay', data);
						config.relayID = data.id;
						config.pass = data.message.args.DappPass;
						wsEvent.relayConnect();
					}
					
					if(data.Error && data.message.action == 'CreateWalletID' && data.message.args.WalletId){
						wsEvent.createWallet({ error: data.Error });
					}else if(data.Error != '' && data.message.action == 'CreateWalletID' && data.message.args.WalletId){
						wsEvent.createWallet({ result: { id: data.message.args.WalletId, relayID: config.relayID } });
					}
					
					if(data.Error && data.message.action == 'WalletConnected' && data.message.args.WalletId){
						wsEvent.walletConnect({ error: data.Error, id: data.message.args.WalletId });
					}else if(data.message.action == 'WalletConnected' && data.message.args.WalletId){
						wsEvent.walletConnect({ result: { id: data.message.args.WalletId } });
					}
					
					if(data.Error && data.message.action == 'WalletDisconnected' && data.message.args.WalletId){
						wsEvent.walletDisconnect({ error: data.Error, id: data.message.args.WalletId });
					}else if(data.message.action == 'WalletDisconnected' && data.message.args.WalletId){
						wsEvent.walletDisconnect({ result: { id: data.message.args.WalletId } });
					}
				}
				
				if(data.from == 'WalletClient' && data.to == 'DappClient'){
					if(data.Error && data.message.action == 'transaction' && data.id){
						wsEvent.actionWallet({ error: data.Error, id: data.id });
					}else if(data.message.action == 'transaction' && data.id){
						wsEvent.actionWallet({ result: { id: data.id, result: data.message } });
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

const createWallet = async () => {
	try{
		config.WSRelay.send(JSON.stringify(
			{
				id: config.relayID, to: "RelayServer",
				message:{
					action: "CreateWalletID",
					args: { }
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

const actionWallet = async (walletId, action) => {
	try{
		config.WSRelay.send(JSON.stringify({
			id: walletId, to: "WalletClient",
			message: {
				action: "transaction",
				status: "request",
				data: action,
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