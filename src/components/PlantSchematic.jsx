import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

const PlantSchematic = ({ realTimeData }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />

      <div className="relative glass rounded-3xl p-6 border border-slate-700/50 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-white">Plant System Overview</h3>
            <p className="text-sm text-slate-500">Real-time Process Visualization</p>
          </div>
          <motion.div
            className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30"
            animate={{ borderColor: ['rgba(16, 185, 129, 0.3)', 'rgba(16, 185, 129, 0.6)', 'rgba(16, 185, 129, 0.3)'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-2 h-2 bg-emerald-400 rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-xs font-medium text-emerald-400">LIVE</span>
          </motion.div>
        </div>

        {/* Schematic Container */}
        <div className="relative h-[380px] rounded-2xl overflow-hidden" style={{
          background: 'radial-gradient(ellipse at center, rgba(15, 23, 42, 0.8) 0%, rgba(2, 6, 23, 0.9) 100%)'
        }}>
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }}
          />

          {/* Building/AHU */}
          <motion.div
            className="absolute top-4 left-1/2 -translate-x-1/2"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 rounded-xl blur-xl" />
              <div className="relative glass-light rounded-xl px-6 py-3 border border-blue-500/30">
                <p className="text-[10px] uppercase tracking-wider text-slate-500 text-center">Building Load</p>
                <motion.p
                  key={realTimeData.load.coolingTons}
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="text-2xl font-bold text-white text-center"
                >
                  {realTimeData.load.coolingTons.toFixed(0)} <span className="text-sm text-slate-400">TR</span>
                </motion.p>
                <div className="flex items-center justify-center space-x-1 mt-1">
                  <Activity className="w-3 h-3 text-blue-400" />
                  <span className="text-xs text-blue-400">{realTimeData.load.current.toFixed(0)}% Load</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Pipes from Building to Chillers */}
          <svg className="absolute top-[85px] left-1/2 -translate-x-1/2 w-40 h-16" viewBox="0 0 160 60">
            {/* Supply Pipe */}
            <motion.path
              d="M 60 0 L 60 60"
              stroke="url(#supplyGradient)"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
            <motion.circle
              cx="60"
              cy="0"
              r="4"
              fill="#06b6d4"
              animate={{ cy: [0, 60, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            {/* Return Pipe */}
            <motion.path
              d="M 100 0 L 100 60"
              stroke="url(#returnGradient)"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
            <motion.circle
              cx="100"
              cy="60"
              r="4"
              fill="#ef4444"
              animate={{ cy: [60, 0, 60] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            <defs>
              <linearGradient id="supplyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0891b2" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="returnGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#dc2626" stopOpacity="0.4" />
              </linearGradient>
            </defs>
          </svg>

          {/* Temperature Labels */}
          <div className="absolute top-[100px] left-[calc(50%-70px)] px-2 py-1 rounded-md bg-cyan-500/20 border border-cyan-500/30">
            <span className="text-xs font-bold text-cyan-400">{realTimeData.temperatures.chwst.toFixed(1)}°C</span>
          </div>
          <div className="absolute top-[100px] left-[calc(50%+30px)] px-2 py-1 rounded-md bg-red-500/20 border border-red-500/30">
            <span className="text-xs font-bold text-red-400">{realTimeData.temperatures.chwrt.toFixed(1)}°C</span>
          </div>

          {/* Chillers */}
          <div className="absolute top-[150px] left-1/2 -translate-x-1/2 flex space-x-4">
            {realTimeData.power.chillers.map((chiller, idx) => (
              <ChillerUnit key={chiller.id} chiller={chiller} index={idx} />
            ))}
          </div>

          {/* Pumps Row */}
          <div className="absolute top-[260px] left-1/2 -translate-x-1/2 flex space-x-8">
            <PumpUnit label="Primary" power={realTimeData.power.primaryPumps} flow={realTimeData.flowRates.chilledWater} color="cyan" />
            <PumpUnit label="Condenser" power={realTimeData.power.condenserPumps} flow={realTimeData.flowRates.condenserWater} color="orange" />
          </div>

          {/* Cooling Towers */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <CoolingTowers
              power={realTimeData.power.coolingTowers}
              cwst={realTimeData.temperatures.cwst}
              cwrt={realTimeData.temperatures.cwrt}
              wetBulb={realTimeData.temperatures.wetBulb}
            />
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 mt-4">
          {[
            { color: 'bg-cyan-500', label: 'CHW Supply' },
            { color: 'bg-red-500', label: 'CHW Return' },
            { color: 'bg-orange-500', label: 'Condenser' }
          ].map((item) => (
            <div key={item.label} className="flex items-center space-x-2">
              <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
              <span className="text-xs text-slate-400">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ChillerUnit = ({ chiller, index }) => {
  const isRunning = chiller.status === 'running';

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.1 * index, type: 'spring' }}
      className="relative"
    >
      {isRunning && (
        <motion.div
          className="absolute inset-0 rounded-xl bg-blue-500/30 blur-lg"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      <div className={`
        relative w-20 h-24 rounded-xl border-2
        ${isRunning
          ? 'bg-gradient-to-b from-blue-900/60 to-blue-950/80 border-blue-500/50'
          : 'bg-slate-800/50 border-slate-700/50'
        }
        flex flex-col items-center justify-center
      `}>
        <motion.div
          className={`w-3 h-3 rounded-full mb-2 ${isRunning ? 'bg-emerald-400' : 'bg-slate-600'}`}
          animate={isRunning ? { boxShadow: ['0 0 0 0 rgba(52, 211, 153, 0.4)', '0 0 0 8px rgba(52, 211, 153, 0)'] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <p className="text-[10px] text-slate-400 font-medium">CH-{chiller.id}</p>
        <motion.p
          key={chiller.power}
          className="text-lg font-bold text-white"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
        >
          {chiller.power.toFixed(0)}
        </motion.p>
        <p className="text-[10px] text-slate-500">kW</p>
      </div>
    </motion.div>
  );
};

const PumpUnit = ({ label, power, flow, color }) => {
  const colorClasses = color === 'cyan'
    ? 'border-cyan-500/30 from-cyan-900/30 to-cyan-950/50'
    : 'border-orange-500/30 from-orange-900/30 to-orange-950/50';
  const textColor = color === 'cyan' ? 'text-cyan-400' : 'text-orange-400';

  return (
    <div className={`px-4 py-3 rounded-xl border bg-gradient-to-b ${colorClasses}`}>
      <div className="flex items-center space-x-2 mb-2">
        <motion.div
          className={`w-4 h-4 rounded-full border-2 ${color === 'cyan' ? 'border-cyan-400' : 'border-orange-400'}`}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <div className={`w-1 h-1 rounded-full ${color === 'cyan' ? 'bg-cyan-400' : 'bg-orange-400'} mt-0.5 ml-0.5`} />
        </motion.div>
        <span className="text-xs text-slate-400">{label}</span>
      </div>
      <p className={`text-sm font-bold ${textColor}`}>{power.toFixed(0)} kW</p>
      <p className="text-[10px] text-slate-500">{flow.toFixed(0)} GPM</p>
    </div>
  );
};

const CoolingTowers = ({ power, cwst, cwrt, wetBulb }) => {
  return (
    <div className="flex items-center space-x-4">
      {/* Tower Visual */}
      <div className="flex space-x-1">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="w-8 h-12 rounded-t-lg bg-gradient-to-b from-slate-700/80 to-slate-800/80 border border-slate-600/50 relative overflow-hidden"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 * i }}
          >
            {/* Fan */}
            <motion.div
              className="absolute top-1 left-1/2 -translate-x-1/2 w-4 h-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.4, repeat: Infinity, ease: 'linear' }}
            >
              {[0, 120, 240].map((deg) => (
                <div
                  key={deg}
                  className="absolute w-2 h-0.5 bg-slate-400 origin-left"
                  style={{ transform: `rotate(${deg}deg)`, top: '50%', left: '50%' }}
                />
              ))}
            </motion.div>
            {/* Water drops */}
            <motion.div
              className="absolute bottom-1 left-1/2 -translate-x-1/2"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <div className="w-1 h-1 bg-cyan-400 rounded-full mb-0.5 mx-auto" />
              <div className="w-0.5 h-0.5 bg-cyan-400 rounded-full" />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Data */}
      <div className="glass-light rounded-xl px-4 py-3 border border-slate-700/50">
        <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">Cooling Towers (9x)</p>
        <p className="text-lg font-bold text-white">{power.toFixed(1)} <span className="text-xs text-slate-400">kW</span></p>
        <div className="flex space-x-3 mt-2 text-[10px]">
          <div>
            <span className="text-slate-500">CWST</span>
            <span className="text-cyan-400 ml-1 font-medium">{cwst.toFixed(1)}°</span>
          </div>
          <div>
            <span className="text-slate-500">CWRT</span>
            <span className="text-orange-400 ml-1 font-medium">{cwrt.toFixed(1)}°</span>
          </div>
          <div>
            <span className="text-slate-500">WB</span>
            <span className="text-emerald-400 ml-1 font-medium">{wetBulb.toFixed(1)}°</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantSchematic;
