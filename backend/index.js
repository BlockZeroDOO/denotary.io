import colors from "colors";
import cors from "cors";
import express from "express";
import fs from "fs";
import http from "http";
import path from "path";
import request from "request";
import "babel-polyfill";

import { getAccount, getStake, getActions, getTable, getContract, getAccountByPubkey, getBlock, getToken, getTokens, getTransaction, getNft, getPrice, getBridges } from "./actions.js";
import { getInfo, getWalletConfig, startInfoDaemon, startSlowDaemon } from "./daemons/index.js";

var host = process.env.API_HOST ?? '127.0.0.1';
const corsOptions = {
	origin: '*',
	optionsSuccessStatus: 200
};

const app = express();
const port = process.env.API_PORT ?? 3001;
app.use(cors(corsOptions));
//app.use(cors());
app.use(express.json());

var server = http.createServer();
server.listen(port, host, function () {
	console.log('Listening Block Explorer on '.bgGreen.white.bold, host + ':' + port);
});
server.on('request', app);

app.get('/api/getInfo', async (req, res) => {
	res.json(getInfo());
});

app.get('/api/getTokens/:id', async (req, res) => {
	res.json(await getTokens(req.params.id));
});

app.get('/api/getBlock/:id', async (req, res) => {
	res.json(await getBlock(req.params.id));
});

app.get('/api/getTransaction/:id', async (req, res) => {
	res.json(await getTransaction(req.params.id));
});

app.get('/api/getAccount/:id', async (req, res) => {
	res.json(await getAccount(req.params.id));
});

app.get('/api/getStake/:id', async (req, res) => {
	res.json(await getStake(req.params.id));
});

app.get('/api/getActions/:account/:limit?/:skip?/:filter?/:after?/:before?', async (req, res) => {
	res.json(await getActions(req.params));
});

app.get('/api/getAccountByPubkey/:id/:from/:offset', async (req, res) => {
	res.json(await getAccountByPubkey(req.params.id, req.params.from, req.params.offset));
});

app.post('/api/getTable/:code/:table/:scope/:limit', async (req, res) => {
	res.json(await getTable(req.params.code, req.params.table, req.params.scope, req.body.index_position, req.body.key_type, req.body.upper_bound, req.body.lower_bound, req.params.limit));
});

app.get('/api/getContract/:id', async (req, res) => {
	res.json(await getContract(req.params.id));
});

app.get('/api/getToken/:name/:symbol', async (req, res) => {
	res.json(await getToken(req.params.name, req.params.symbol));
});

/*
load collections


POST
https://globalforce.io/api/getTable/gf.nft/collections/gf.nft/500
{"upper_bound":"","lower_bound":""}

curl 'https://globalforce.io/api/getTable/gf.nft/collections/gf.nft/500' --data-raw '{"upper_bound":"","lower_bound":""}'


{"rows":[
{"cid":1,"anybody":0,"cname":"First NFT collection","cowner":"gf","cdesc":"Description.","last_update":1692606793},
{"cid":2,"anybody":0,"cname":"NF I","cowner":"onenewaccnt1","cdesc":"Collections type I","last_update":1694878886},
{"cid":3,"anybody":1,"cname":"NFT III","cowner":"onenewaccnt1","cdesc":"DESCR WWF","last_update":1696883755},
{"cid":4,"anybody":1,"cname":"NFT III","cowner":"onenewaccnt1","cdesc":"DESCR WWF v2.0","last_update":1696883899}


load nft from collection 2

Api    /api/getNft/:by/:query/:sort/:position/:limit
curl http://127.0.0.1:14701/api/getNft/cid/2/desc/0/10


load nft from owner onenewaccnt1

Api    /api/getNft/:by/:query/:sort/:position/:limit
curl http://127.0.0.1:14701/api/getNft/towner/onenewaccnt1/desc/0/10


load nft on market

Api    /api/getNft/:by/:query/:sort/:position/:limit
curl http://127.0.0.1:14701/api/getNft/sell/1/desc/0/10

{"total":5,"result":[{"tid":"188","cid":10,"tname":"Apple Store","cname":"Commemorative NFTs GlobalForce","cdesc":"Commemorative NFTs to celebrate significant events in the GlobalForce ecosystem","cowner":"gf","towner":"vadim1111111","tcreator":"gf","tcreatorfee":0,"turl":"https://globalforce.io","asset_id":196,"sell":1,"price":"20.0000 GFL","token":"eosio.token","order_id":"24","tstake":0,"tfreezetime":0,"tlifetime":0,"idata":"{}","mdata":"{}","last_update":1728314442,"usdt":"2.0100 USDT"}


load nft on market and seller vadim1111111

Api    /api/getNft/:by/:query/:sort/:position/:limit/sort_key?/sort_value?
curl http://127.0.0.1:14701/api/getNft/sell/1/desc/0/10/towner/vadim1111111

accepted values for sorting queryes

			by
				tid
				cid
				towner
				tcreator
				asset_id
				sell
				tstake
				tfreezetime
				tlifetime
			sort
				asc
				desc
			sort_key
				cid
				towner
				tcreator
				asset_id
				sell
				tstake
				tfreezetime
				tlifetime
				last_update
				
*/
app.get('/api/getNft/:by/:query/:sort/:position/:limit/:sort_key?/:sort_value?', async (req, res) => {
	res.json(await getNft(req.params));
});

app.get('/api/getPrice/:contract/:symbol', async (req, res) => {
	res.json(await getPrice(req.params.contract, req.params.symbol));
});

app.get('/api/getBridges', async (req, res) => {
	res.json(await getBridges());
});

app.get('/api/getWalletConfig', async (req, res) => {
	res.json(getWalletConfig());
});

startInfoDaemon();
startSlowDaemon();