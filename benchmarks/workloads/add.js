/* Caliper workload: add products */
'use strict';
const { WorkloadModuleBase } = require('@hyperledger/caliper-core');

class AddWorkload extends WorkloadModuleBase {
  async submitTransaction() {
    const id = `PX${Date.now()}${Math.floor(Math.random()*1000)}`;
    const args = ['AddProduct', id, 'Widget', 'Manufacturer', 'bench'];
    await this.sutAdapter.sendRequests({ contractId: 'supplychain', contractFunction: 'AddProduct', invokerIdentity: 'admin', contractArguments: args, readOnly: false });
  }
}
function createWorkloadModule() { return new AddWorkload(); }
module.exports.createWorkloadModule = createWorkloadModule;
