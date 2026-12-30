from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import random
import numpy as np
import networkx as nx

app = FastAPI(title="SkyMesh API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[f"http://{host}:{port}" for host in ("localhost", "127.0.0.1") for port in range(3000, 3020)],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated LEO satellite constellation
class SatelliteConstellation:
    def __init__(self):
        self.satellites = []
        self.network_graph = nx.Graph()
        self.is_simulating = False
        self.initialize_constellation()
    
    def initialize_constellation(self):
        """Initialize a Walker star constellation pattern"""
        num_planes = 6
        sats_per_plane = 11
        altitude = 550  # km (Starlink-like)
        inclination = 53  # degrees
        
        for plane in range(num_planes):
            for sat in range(sats_per_plane):
                satellite = {
                    "id": plane * sats_per_plane + sat,
                    "name": f"SAT-{plane+1:02d}-{sat+1:02d}",
                    "orbit": f"Plane {plane+1}",
                    "altitude": altitude,
                    "inclination": inclination,
                    "orbit_position": (plane * 360 / num_planes + sat * 360 / sats_per_plane) % 360,
                    "status": "active" if random.random() > 0.1 else "maintenance",
                    "connections": 0,
                    "signal_strength": random.randint(75, 100)
                }
                self.satellites.append(satellite)
                self.network_graph.add_node(satellite["id"], **satellite)
        
        # Create inter-satellite links
        self.create_isl_links()
    
    def create_isl_links(self):
        """
        Create Inter-Satellite Links (ISL).
        In production, this would:
        - Calculate line-of-sight visibility
        - Account for Earth occlusion
        - Optimize for minimum latency
        - Handle handover between satellites
        """
        for i, sat1 in enumerate(self.satellites):
            for j, sat2 in enumerate(self.satellites):
                if i < j:
                    # Calculate distance
                    distance = self.calculate_distance(sat1, sat2)
                    
                    # Create link if within range (typical ISL range: 1000-5000km)
                    if distance < 4000:
                        latency = distance / 300000  # Speed of light in km/s
                        self.network_graph.add_edge(
                            sat1["id"], 
                            sat2["id"],
                            weight=latency,
                            distance=distance,
                            bandwidth=random.uniform(10, 40)  # Gbps
                        )
                        sat1["connections"] += 1
                        sat2["connections"] += 1
    
    def calculate_distance(self, sat1, sat2):
        """Calculate 3D distance between two satellites"""
        # Simplified calculation (production would use orbital mechanics)
        pos_diff = abs(sat1["orbit_position"] - sat2["orbit_position"])
        if pos_diff > 180:
            pos_diff = 360 - pos_diff
        
        # Approximate distance based on angular separation
        distance = pos_diff * 10  # Simplified
        return distance
    
    def find_route(self, source, destination):
        """
        Find optimal route using Dijkstra's algorithm.
        In production, this would:
        - Use adaptive routing algorithms
        - Consider congestion and load balancing
        - Handle dynamic topology changes
        - Optimize for latency and reliability
        """
        try:
            path = nx.shortest_path(
                self.network_graph, 
                source, 
                destination, 
                weight='weight'
            )
            total_latency = nx.shortest_path_length(
                self.network_graph, 
                source, 
                destination, 
                weight='weight'
            )
            return {
                "path": path,
                "hops": len(path) - 1,
                "latency": total_latency * 1000  # Convert to ms
            }
        except nx.NetworkXNoPath:
            return None
    
    def update_positions(self):
        """Update satellite positions (simulation)"""
        for sat in self.satellites:
            sat["orbit_position"] = (sat["orbit_position"] + 0.1) % 360
            sat["signal_strength"] = max(60, min(100, sat["signal_strength"] + random.randint(-2, 2)))

constellation = SatelliteConstellation()

class SimulationRequest(BaseModel):
    action: str  # 'start' or 'stop'

@app.get("/")
async def root():
    return {"message": "SkyMesh API - LEO Satellite Constellation Routing Simulator"}

@app.get("/satellites")
async def get_satellites():
    """
    Get all satellites in the constellation.
    In production, this would:
    - Query satellite telemetry systems
    - Include real-time orbital data
    - Provide status from ground stations
    - Include health monitoring data
    """
    return constellation.satellites

@app.get("/network")
async def get_network_status():
    """
    Get network status metrics.
    In production, this would:
    - Aggregate link status
    - Calculate network-wide metrics
    - Provide congestion information
    - Include handover statistics
    """
    active_sats = len([s for s in constellation.satellites if s["status"] == "active"])
    active_links = constellation.network_graph.number_of_edges()
    
    # Calculate average latency (sample routes)
    latencies = []
    for _ in range(10):
        source = random.choice([s["id"] for s in constellation.satellites if s["status"] == "active"])
        dest = random.choice([s["id"] for s in constellation.satellites if s["status"] == "active" and s["id"] != source])
        route = constellation.find_route(source, dest)
        if route:
            latencies.append(route["latency"])
    
    avg_latency = np.mean(latencies) if latencies else 0
    
    return {
        "active_satellites": active_sats,
        "total_satellites": len(constellation.satellites),
        "active_links": active_links,
        "avg_latency": round(avg_latency, 2),
        "throughput": round(random.uniform(15, 25), 1),
        "network_health": round(random.uniform(0.85, 0.98), 2)
    }

@app.get("/routing")
async def get_routing_data():
    """
    Get routing performance data.
    In production, this would:
    - Track routing table updates
    - Monitor convergence time
    - Provide handover statistics
    - Include packet loss metrics
    """
    data = []
    for i in range(20):
        data.append({
            "time": f"{i}s",
            "latency": round(random.uniform(15, 45), 1),
            "throughput": round(random.uniform(18, 25), 1),
            "packet_loss": round(random.uniform(0.01, 0.05), 3)
        })
    return data

@app.post("/simulate")
async def toggle_simulation(request: SimulationRequest):
    """
    Start/stop constellation simulation.
    In production, this would:
    - Update orbital mechanics
    - Simulate link handovers
    - Model traffic patterns
    - Generate realistic telemetry
    """
    if request.action == "start":
        constellation.is_simulating = True
        return {"status": "started", "message": "Simulation started"}
    elif request.action == "stop":
        constellation.is_simulating = False
        return {"status": "stopped", "message": "Simulation stopped"}
    else:
        raise HTTPException(status_code=400, detail="Invalid action")

@app.post("/route")
async def calculate_route(source_id: int, destination_id: int):
    """
    Calculate optimal route between two satellites.
    In production, this would:
    - Use advanced routing algorithms
    - Consider multiple metrics
    - Provide alternative paths
    - Handle failover scenarios
    """
    route = constellation.find_route(source_id, destination_id)
    if route:
        return {
            "success": True,
            "route": route,
            "source": source_id,
            "destination": destination_id
        }
    else:
        raise HTTPException(status_code=404, detail="No route found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8007)
