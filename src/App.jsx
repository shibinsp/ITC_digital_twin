import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import KPICards from './components/KPICards';
import PlantSchematic from './components/PlantSchematic';
import EnergyCharts from './components/EnergyCharts';
import EquipmentStatus from './components/EquipmentStatus';
import AIOptimization from './components/AIOptimization';
import SavingsProjection from './components/SavingsProjection';
import ProjectTimeline from './components/ProjectTimeline';
import { useSimulatedData } from './hooks/useSimulatedData';

function App() {
  const { realTimeData, trendData, monthlySavings, baseData } = useSimulatedData(2000);
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '◉' },
    { id: 'equipment', label: 'Equipment', icon: '⚙' },
    { id: 'optimization', label: 'AI Optimization', icon: '🧠' },
    { id: 'savings', label: 'Savings & ROI', icon: '📈' },
    { id: 'timeline', label: 'Project Timeline', icon: '🗓' }
  ];

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
            top: '-10%',
            left: '-10%',
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 70%)',
            bottom: '-5%',
            right: '-5%',
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <Header realTimeData={realTimeData} />

      {/* Navigation Tabs */}
      <div className="relative z-10 px-6 py-4">
        <div className="max-w-[1800px] mx-auto">
          <div className="glass rounded-2xl p-2 inline-flex space-x-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3 rounded-xl font-medium text-sm transition-all flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl tab-active"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab.icon}</span>
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-6">
        <div className="max-w-[1800px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <KPICards realTimeData={realTimeData} baseData={baseData} />
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <PlantSchematic realTimeData={realTimeData} />
                    <EnergyCharts trendData={trendData} realTimeData={realTimeData} baseData={baseData} />
                  </div>
                </div>
              )}

              {activeTab === 'equipment' && (
                <EquipmentStatus realTimeData={realTimeData} baseData={baseData} />
              )}

              {activeTab === 'optimization' && (
                <AIOptimization realTimeData={realTimeData} trendData={trendData} />
              )}

              {activeTab === 'savings' && (
                <SavingsProjection monthlySavings={monthlySavings} baseData={baseData} />
              )}

              {activeTab === 'timeline' && (
                <ProjectTimeline />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-4 mt-8">
        <div className="max-w-[1800px] mx-auto">
          <div className="glass rounded-xl px-6 py-4">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>ITC Cooling Plant Digital Twin v1.0</span>
              </div>
              <span className="text-gradient-animated font-medium">AI/IoT Energy Optimization Platform</span>
              <span>Last Updated: {new Date().toLocaleString()}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
