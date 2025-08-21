#!/usr/bin/env bash
set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
ASSETS="${ROOT}/_fabric/fabric-samples/test-network"

if [ ! -d "${ASSETS}" ]; then
  echo "Missing fabric-samples test-network. Run bootstrap.sh first."
  exit 1
fi

cd "${ASSETS}"
# Bring up test-network with 2 orgs and create channel
./network.sh down || true
./network.sh up createChannel -c mychannel -ca
echo "Test network is up with channel mychannel"
