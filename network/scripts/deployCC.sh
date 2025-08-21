#!/usr/bin/env bash
set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
TEST_NET="${ROOT}/_fabric/fabric-samples/test-network"
CC_SRC_PATH="${ROOT}/chaincode/javascript"
CC_NAME="supplychain"
CC_LABEL="supplychain_1"
CC_LANG="javascript"
CHANNEL_NAME="mychannel"

if [ ! -d "${TEST_NET}" ]; then
  echo "Missing test-network. Run startNetwork.sh first."
  exit 1
fi

cd "${TEST_NET}"
# Package & deploy
./network.sh deployCC -ccn ${CC_NAME} -ccp "${CC_SRC_PATH}" -ccl ${CC_LANG}
echo "Chaincode '${CC_NAME}' deployed on channel '${CHANNEL_NAME}'"
