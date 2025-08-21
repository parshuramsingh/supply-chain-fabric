# Design Notes

- **Asset model**: `productId`, `name`, `owner`, `status`, `metadata`, `docType: 'product'`
- **Access control**: Kept simple for demo. Extend by checking `ctx.clientIdentity.getMSPID()` to restrict transitions.
- **Rich queries**: `QueryProductsByOwner(owner)` demonstrates CouchDB selector query.
- **History**: `GetHistory(productId)` uses the ledger history API for audit trails.
