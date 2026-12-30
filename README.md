# 🛰️ SkyMesh

> **Research prototype — not production ready.** Synthetic satellite positions and network topology; no physical satellite or production network control. Demonstration only; not a production service. Original feature descriptions below are aspirations rather than verified capabilities. See [audit notes](docs/AUDIT-2026-12-30.md).


![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green.svg)
![React](https://img.shields.io/badge/React-18.2-cyan.svg)
![Networking](https://img.shields.io/badge/Satellite-sky.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

**LEO Satellite Constellation Routing Simulator** - Simulate and optimize space-based communication networks

## 🎯 Features

- **Constellation Design**: Walker star pattern orbital configuration
- **ISL Simulation**: Inter-satellite laser link modeling
- **Routing Algorithms**: Dijkstra and adaptive routing protocols
- **Real-Time Telemetry**: Live satellite health monitoring
- **Network Analytics**: Latency, throughput, and packet loss tracking
- **Handover Simulation**: Seamless connection switching

## 🏗️ Architecture

```mermaid
graph TB
    A[Ground Station] --> B[Gateway Station]
    B --> C[Satellite Network]
    C --> D[ISL Network]
    D --> E[Routing Engine]
    E --> F[User Device]
    C --> G[Telemetry]
    G --> H[Network Management]
```

## 🚀 Installation

### Prerequisites
- Python 3.9+
- Node.js 18+
- Git

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python main.py
```

Backend runs on `http://localhost:8007`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3007`

## 📊 Tech Stack

### Frontend
- **React 18.2** - UI Framework
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Recharts** - Data Visualization
- **Axios** - HTTP Client

### Backend
- **FastAPI** - Web Framework
- **NetworkX** - Graph Algorithms
- **NumPy** - Numerical Computing
- **Uvicorn** - ASGI Server
- **Pydantic** - Data Validation

### Simulation
- **Orbital Mechanics** - Keplerian orbit simulation
- **ISL Modeling** - Inter-satellite link simulation
- **Routing Protocols** - Dijkstra and adaptive routing
- **Handover Algorithms** - Connection switching logic
- **Network Topology** - Dynamic graph management

## 📡 API Endpoints

### `GET /satellites`
Get all satellites in the constellation

**Response:**
```json
[
  {
    "id": 1,
    "name": "SAT-01-01",
    "orbit": "Plane 1",
    "altitude": 550,
    "inclination": 53,
    "orbit_position": 0,
    "status": "active",
    "connections": 4,
    "signal_strength": 92
  }
]
```

### `GET /network`
Get network status metrics

**Response:**
```json
{
  "active_satellites": 60,
  "total_satellites": 66,
  "active_links": 245,
  "avg_latency": 28.5,
  "throughput": 21.3,
  "network_health": 0.94
}
```

### `POST /simulate`
Start/stop constellation simulation

**Request:**
```json
{
  "action": "start"
}
```

**Response:**
```json
{
  "status": "started",
  "message": "Simulation started"
}
```

### `POST /route`
Calculate optimal route between satellites

**Request:**
```json
{
  "source_id": 1,
  "destination_id": 45
}
```

**Response:**
```json
{
  "success": true,
  "route": {
    "path": [1, 2, 15, 45],
    "hops": 3,
    "latency": 23.4
  }
}
```

## 🛰️ Constellation Specifications

- **Total Satellites**: 66 (6 planes × 11 satellites)
- **Altitude**: 550km
- **Inclination**: 53°
- **Orbital Period**: 95 minutes
- **Coverage**: Global (4+ satellites visible)
- **ISL Range**: Up to 4000km
- **ISL Bandwidth**: 10-40 Gbps

## 📈 Performance Metrics

- **Latency**: 15-45ms (vs 600ms GEO)
- **Throughput**: 10-40 Gbps per ISL
- **Handover Time**: <50ms
- **Network Availability**: 99.9%
- **Coverage**: Global continuous
- **Scalability**: 1000+ satellites

## 🔬 Research Applications

- **Rural Broadband**: Connecting underserved areas
- **Maritime Connectivity**: Internet for ships
- **Aviation Services**: In-flight connectivity
- **Emergency Response**: Disaster communications
- **IoT Networks**: Global sensor connectivity
- **Military/Defense**: Tactical communications

## 🔮 Future Roadmap

- [ ] ML-based routing optimization
- [ ] Hybrid 5G integration
- [ ] Optical ISL simulation
- [ ] Orbital debris modeling
- [ ] Power management
- [ ] Economic modeling

## 📜 Standards Compliance

- **ITU Regulations**: Spectrum allocation
- **CCSDS Standards**: Space data systems
- **ISO Standards**: Space operations
- **FCC Licensing**: Regulatory compliance
- **Space Law**: Outer Space Treaty

## 🌍 Applications

- **Rural Internet**: 3B unconnected people
- **Maritime**: Global shipping connectivity
- **Aviation**: In-flight broadband
- **Emergency**: Disaster recovery
- **IoT**: Global sensor networks
- **Defense**: Secure communications

## 🤝 Contributing

This is an academic project for final-year engineering students. For production deployment, integrate with actual satellite telemetry systems and implement full orbital mechanics.

## 📄 License

MIT License - See LICENSE file for details

## 👥 Team

Vitarn-HQ Project Factory - Elite Batch (41-50)

---

**Built with 🛰️ for global connectivity**
