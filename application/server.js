/*
 * Express API to interact with Fabric network
 */
'use strict';

const path = require('path');
const fs = require('fs');
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const { Gateway, Wallets } = require('fabric-network');

const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

const ccpPath = path.resolve(__dirname, '..', '_fabric', 'fabric-samples', 'test-network', 'organizations', 'peerOrganizations', 'org1.example.com', 'connection-org1.json');

async function getContract() {
  const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));
  const wallet = await Wallets.newFileSystemWallet(path.join(__dirname, 'wallet'));
  const identity = await wallet.get('appUser');
  if (!identity) {
    throw new Error('Missing identity "appUser". Run enrollAdmin.js and registerUser.js');
  }
  const gateway = new Gateway();
  await gateway.connect(ccp, {
    wallet,
    identity: 'appUser',
    discovery: { enabled: true, asLocalhost: true }
  });
  const network = await gateway.getNetwork('mychannel');
  const contract = network.getContract('supplychain');
  return { contract, gateway };
}

app.post('/api/product', async (req, res) => {
  const { productId, name, owner, metadata } = req.body;
  try {
    const { contract, gateway } = await getContract();
    const result = await contract.submitTransaction('AddProduct', productId, name, owner, metadata || '');
    await gateway.disconnect();
    res.json(JSON.parse(result.toString()));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/product/status', async (req, res) => {
  const { productId, status, owner } = req.body;
  try {
    const { contract, gateway } = await getContract();
    const result = await contract.submitTransaction('UpdateProductStatus', productId, status, owner || '');
    await gateway.disconnect();
    res.json(JSON.parse(result.toString()));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/product/:id', async (req, res) => {
  try {
    const { contract, gateway } = await getContract();
    const result = await contract.evaluateTransaction('ReadProduct', req.params.id);
    await gateway.disconnect();
    res.json(JSON.parse(result.toString()));
  } catch (e) {
    res.status(404).json({ error: e.message });
  }
});

app.get('/api/product/:id/history', async (req, res) => {
  try {
    const { contract, gateway } = await getContract();
    const result = await contract.evaluateTransaction('GetHistory', req.params.id);
    await gateway.disconnect();
    res.json(JSON.parse(result.toString()));
  } catch (e) {
    res.status(404).json({ error: e.message });
  }
});

app.get('/', (_, res) => res.send('Fabric Supply Chain API is up.'));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
