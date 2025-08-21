# Fabric Supply Chain Tracker (Hyperledger Fabric)

A production-style **Hyperledger Fabric** sample that tracks products across a supply chain
(Manufacturer → Shipper → Retailer → Delivered). It showcases:
- **Chaincode (JavaScript)** with rich queries and history API
- **Fabric CA identity management**
- **Node.js backend** using Fabric SDK (`fabric-network`)
- **Caliper benchmarking** scaffolding
- One-command deployment against the official **Fabric Test Network**

> Targeted for recruiters: Fabric CA, Chaincode, Fabric SDK, Caliper ✔

---

## Quick Start

### Prerequisites
- Docker, Docker Compose
- Node.js 18+ and npm
- Git, cURL
- 8GB RAM free (for Fabric containers)

### 1) Bootstrap Fabric binaries & test network
This will download `fabric-samples` and Fabric binaries into `./_fabric`.

```bash
cd network/scripts
bash bootstrap.sh
```

### 2) Start test-network and deploy chaincode
```bash
bash startNetwork.sh
# Deploy & init chaincode (channel 'mychannel', cc name 'supplychain')
bash deployCC.sh
```

### 3) Enroll identities & run API
```bash
cd ../../application
npm install
# Enroll admin and register application user "appUser"
node enrollAdmin.js
node registerUser.js
# Start API server on http://localhost:4000
npm start
```

### 4) Try it (HTTP API)
```bash
# Add product
curl -X POST http://localhost:4000/api/product -H "Content-Type: application/json" -d '{"productId":"P1001","name":"iPhone Box","owner":"Manufacturer","metadata":"batch-001"}'

# Update status
curl -X POST http://localhost:4000/api/product/status -H "Content-Type: application/json" -d '{"productId":"P1001","status":"Shipped","owner":"Shipper"}'

# Read one
curl http://localhost:4000/api/product/P1001

# History
curl http://localhost:4000/api/product/P1001/history
```

### 5) Benchmark (Caliper – optional)
Edit `benchmarks/caliper-config.json` if needed, then:
```bash
cd benchmarks
npm install
npm run bench
```

### 6) Tear down
```bash
cd network/scripts
bash teardown.sh
```

---

## Repository Structure
```
supply-chain-fabric/
│── chaincode/javascript/        # Chaincode (JS)
│── application/                 # Node.js backend (Fabric SDK, Express)
│── network/scripts/             # Bootstrap & deployment helpers
│── benchmarks/                  # Caliper scaffold
│── docs/                        # Diagrams & notes
└── README.md
```

---

## Notes
- This repo **reuses** the official Fabric `test-network` from `fabric-samples`. We do **not** vendor images or binaries.
- The scripts ensure your chaincode here is packaged & deployed to the test network (channel `mychannel`).
