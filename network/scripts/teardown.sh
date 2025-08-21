#!/usr/bin/env bash
set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
ASSETS="${ROOT}/_fabric/fabric-samples/test-network"

if [ -d "${ASSETS}" ]; then
  cd "${ASSETS}"
  ./network.sh down || true
fi
echo "Network torn down."
