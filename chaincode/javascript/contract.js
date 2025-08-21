/*
 * SPDX-License-Identifier: Apache-2.0
 */
'use strict';

const { Contract } = require('fabric-contract-api');

class SupplyChainContract extends Contract {

  async InitLedger(ctx) {
    const products = [
      { productId: 'P100', name: 'Laptop', owner: 'Manufacturer', status: 'Created', metadata: 'batch-xyz', docType: 'product' },
      { productId: 'P101', name: 'Phone', owner: 'Manufacturer', status: 'Created', metadata: 'batch-abc', docType: 'product' }
    ];
    for (const p of products) {
      await ctx.stub.putState(p.productId, Buffer.from(JSON.stringify(p)));
    }
    return 'Ledger initialized';
  }

  async AddProduct(ctx, productId, name, owner, metadata) {
    const exists = await this.ProductExists(ctx, productId);
    if (exists) throw new Error(`Product ${productId} already exists`);
    const product = { productId, name, owner, status: 'Created', metadata, docType: 'product' };
    await ctx.stub.putState(productId, Buffer.from(JSON.stringify(product)));
    return product;
  }

  async UpdateProductStatus(ctx, productId, status, owner) {
    const productJSON = await ctx.stub.getState(productId);
    if (!productJSON || productJSON.length === 0) throw new Error(`Product ${productId} not found`);
    const product = JSON.parse(productJSON.toString());
    product.status = status;
    if (owner) product.owner = owner;
    await ctx.stub.putState(productId, Buffer.from(JSON.stringify(product)));
    return product;
  }

  async ReadProduct(ctx, productId) {
    const productJSON = await ctx.stub.getState(productId);
    if (!productJSON || productJSON.length === 0) throw new Error(`Product ${productId} not found`);
    return JSON.parse(productJSON.toString());
  }

  async GetHistory(ctx, productId) {
    const iterator = await ctx.stub.getHistoryForKey(productId);
    const results = [];
    while (true) {
      const res = await iterator.next();
      if (res.value && res.value.value) {
        const tx = res.value;
        const record = tx.value.toString('utf8') ? JSON.parse(tx.value.toString('utf8')) : null;
        results.push({
          txId: tx.tx_id,
          isDelete: tx.is_delete,
          timestamp: tx.timestamp,
          value: record
        });
      }
      if (res.done) {
        await iterator.close();
        return results;
      }
    }
  }

  async ProductExists(ctx, productId) {
    const productJSON = await ctx.stub.getState(productId);
    return productJSON && productJSON.length > 0;
  }

  async QueryProductsByOwner(ctx, owner) {
    const query = {
      selector: {
        docType: 'product',
        owner: owner
      }
    };
    const iterator = await ctx.stub.getQueryResult(JSON.stringify(query));
    const results = [];
    while (true) {
      const res = await iterator.next();
      if (res.value && res.value.value) {
        const strVal = res.value.value.toString('utf8');
        const record = JSON.parse(strVal);
        results.push(record);
      }
      if (res.done) {
        await iterator.close();
        return results;
      }
    }
  }
}

module.exports = SupplyChainContract;
