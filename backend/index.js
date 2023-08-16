import "babel-polyfill";

import bodyParser from "body-parser";
import colors from "colors";
import cors from "cors";
import express from "express";
import fs from "fs";
import http from "http";
import path from "path";
import request from "request";

import { getAccount, getActions, getTable, getContract, getAccountByPubkey, getBlock, getToken, getTokens, getTransaction, getVoters } from "./actions.js";
import { getInfo, startInfoDaemon, startMarketDaemon, startSlowDaemon } from "./daemons/index.js";


//import https from "https";
var host = process.env.API_HOST ?? '0.0.0.0';
const corsOptions = {
  origin: '*',
  optionsSuccessStatus: 200
};

const app = express();
const port = process.env.API_PORT ?? 3001;
app.use(cors(corsOptions));
//app.use(cors());
app.use(bodyParser.json());

var options = {
  //key: fs.readFileSync(path.join('/var/cff_server/ssl/globalforce.io/', 'privkey.pem')),
  //cert: fs.readFileSync(path.join('/var/cff_server/ssl/globalforce.io/', 'cert.pem')),
  requestCert: false,
  rejectUnauthorized: false
};
//var server = https.createServer(options);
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

app.get('/api/getActions/:id', async (req, res) => {
  res.json(await getActions(req.params.id));
});

app.get('/api/getActions/:id/:from/:offset', async (req, res) => {
  res.json(await getActions(req.params.id, req.params.from, req.params.offset));
});

app.get('/api/getAccountByPubkey/:id/:from/:offset', async (req, res) => {
  res.json(await getAccountByPubkey(req.params.id, req.params.from, req.params.offset));
});

app.post('/api/getTable/:code/:table/:scope/:limit', async (req, res) => {
  res.json(await getTable(req.params.code, req.params.table, req.params.scope, req.body.index_position, req.body.upper_bound, req.body.lower_bound, req.params.limit));
});

app.get('/api/getContract/:id', async (req, res) => {
  res.json(await getContract(req.params.id));
});

app.get('/api/getVotersInfo', async (req, res) => {
  res.json(await getVoters());
});

// app.get('/api/getPrices', async (req, res) => {
//   res.json(await getPrices());
// });

// app.get('/api/getEmission', async (req, res) => {
//   res.json(await getEmission());
// });

// app.get('/api/getUsers', async (req, res) => {
//   res.json(await getUsers());
// });

app.get('/api/getToken/:name/:symbol', async (req, res) => {
  res.json(await getToken(req.params.name, req.params.symbol));
});

//app.listen(port, () => console.log('Block explorer server on explorer.globalforce.io:'+port) );

startMarketDaemon();
startInfoDaemon();
startSlowDaemon();
