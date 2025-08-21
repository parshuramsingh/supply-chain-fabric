#!/usr/bin/env bash
set -e

# Create local folder for fabric assets
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
ASSETS="${ROOT}/_fabric"
mkdir -p "${ASSETS}"
cd "${ASSETS}"

# Download fabric-samples and binaries (v2.5)
if [ ! -d "fabric-samples" ]; then
  echo "Cloning fabric-samples ..."
  git clone https://github.com/hyperledger/fabric-samples.git
fi

cd fabric-samples
git pull || true

# Download platform-specific binaries (script provided by samples)
echo "Downloading Fabric binaries & Docker images ..."
bash scripts/bootstrap.sh 2.5.0 1.5.7

echo "Bootstrap complete. Test network is at: ${ASSETS}/fabric-samples/test-network"
