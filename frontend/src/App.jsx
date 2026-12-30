import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Satellite, Radio, Globe, Activity, Zap, AlertTriangle, CheckCircle, Network } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, ScatterChart, Scatter } from 'recharts'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8007'

function App() {
  const [satellites, setSatellites] = useState([])
  const [networkStatus, setNetworkStatus] = useState(null)
  const [routingData, setRoutingData] = useState([])
  const [isSimulating, setIsSimulating] = useState(false)

  useEffect(() => {
    fetchSatellites()
    fetchNetworkStatus()
    fetchRoutingData()
  }, [])

  const fetchSatellites = async () => {
    try {
      const response = await axios.get(`${API_URL}/satellites`)
      setSatellites(response.data)
    } catch (error) {
      console.error('Failed to fetch satellites:', error)
    }
  }

  const fetchNetworkStatus = async () => {
    try {
      const response = await axios.get(`${API_URL}/network`)
      setNetworkStatus(response.data)
    } catch (error) {
      console.error('Failed to fetch network status:', error)
    }
  }

  const fetchRoutingData = async () => {
    try {
      const response = await axios.get(`${API_URL}/routing`)
      setRoutingData(response.data)
    } catch (error) {
      console.error('Failed to fetch routing data:', error)
    }
  }

  const toggleSimulation = async () => {
    try {
      await axios.post(`${API_URL}/simulate`, { action: isSimulating ? 'stop' : 'start' })
      setIsSimulating(!isSimulating)
    } catch (error) {
      console.error('Simulation toggle failed:', error)
    }
  }

  const constellationData = satellites.map(sat => ({
    x: sat.orbit_position,
    y: sat.altitude,
    z: sat.inclination,
    name: sat.name,
    status: sat.status
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-sky-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Satellite className="w-8 h-8 text-sky-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
              SkyMesh
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Globe className="w-4 h-4 text-sky-400" />
            <span>LEO Constellation</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-sky-500/10 to-sky-500/5 border border-sky-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Satellite className="w-5 h-5 text-sky-400" />
              <span className="text-gray-400 text-sm">Active Satellites</span>
            </div>
            <p className="text-3xl font-bold text-sky-400">{networkStatus?.active_satellites || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Radio className="w-5 h-5 text-blue-400" />
              <span className="text-gray-400 text-sm">Links Active</span>
            </div>
            <p className="text-3xl font-bold text-blue-400">{networkStatus?.active_links || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              <span className="text-gray-400 text-sm">Latency</span>
            </div>
            <p className="text-3xl font-bold text-cyan-400">{networkStatus?.avg_latency || 0}ms</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-500/10 to-indigo-500/5 border border-indigo-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-indigo-400" />
              <span className="text-gray-400 text-sm">Throughput</span>
            </div>
            <p className="text-3xl font-bold text-indigo-400">{networkStatus?.throughput || 0}Gbps</p>
          </div>
        </motion.div>

        {/* Constellation Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-sky-500/20 rounded-2xl p-8 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-sky-400">Constellation Overview</h2>
            <button
              onClick={toggleSimulation}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                isSimulating
                  ? 'bg-red-500/20 border border-red-500/40 text-red-400'
                  : 'bg-sky-500/20 border border-sky-500/40 text-sky-400'
              }`}
            >
              {isSimulating ? 'Stop Simulation' : 'Start Simulation'}
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="x" name="Orbit Position" stroke="#4a5568" />
              <YAxis dataKey="y" name="Altitude (km)" stroke="#4a5568" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #0ea5e9' }}
                itemStyle={{ color: '#e0e0e0' }}
                cursor={{ strokeDasharray: '3 3' }}
              />
              <Scatter name="Satellites" data={constellationData} fill="#0ea5e9" />
            </ScatterChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Satellite List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-sky-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-sky-400">Satellite Status</h2>
          <div className="space-y-4">
            {satellites.map((sat) => (
              <motion.div
                key={sat.id}
                whileHover={{ scale: 1.01 }}
                className="bg-[#0a0a0f]/50 border border-sky-500/20 rounded-xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Satellite className="w-5 h-5 text-sky-400" />
                      <span className="font-semibold">{sat.name}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${sat.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {sat.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">Orbit: {sat.orbit} | Altitude: {sat.altitude}km</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm text-gray-400">Connections</p>
                    <p className="text-2xl font-bold text-sky-400">{sat.connections}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-sky-500 to-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${sat.signal_strength}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-400">{sat.signal_strength}% Signal</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Routing Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-sky-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-sky-400">Routing Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={routingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="time" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #0ea5e9' }}
                itemStyle={{ color: '#e0e0e0' }}
              />
              <Area type="monotone" dataKey="latency" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} name="Latency (ms)" />
              <Area type="monotone" dataKey="throughput" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} name="Throughput (Gbps)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </main>
    </div>
  )
}

export default App
