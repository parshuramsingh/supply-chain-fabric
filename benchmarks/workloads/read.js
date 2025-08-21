/* Caliper workload: read random product */
'use strict';
const { WorkloadModuleBase } = require('@hyperledger/caliper-core');

class ReadWorkload extends WorkloadModuleBase {
  async submitTransaction() {
    const id = 'P100'; // from InitLedger
    await this.sutAdapter.sendRequests({ contractId: 'supplychain', contractFunction: 'ReadProduct', invokerIdentity: 'admin', contractArguments: [id], readOnly: true });
  }
}
function createWorkloadModule() { return new ReadWorkload(); }
module.exports.createWorkloadModule = createWorkloadModule;
