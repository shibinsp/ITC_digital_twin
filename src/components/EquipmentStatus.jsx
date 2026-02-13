import React from 'react';
import { motion } from 'framer-motion';
import { Gauge, Zap, Wind, Droplets, AlertTriangle, CheckCircle, Thermometer } from 'lucide-react';

const EquipmentStatus = ({ realTimeData, baseData }) => {
  return (
    <div className="space-y-6">
      {/* Chillers Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-blue-400 to-blue-600" />
          <div>
            <h3 className="text-lg font-bold text-white">Chillers</h3>
            <p className="text-sm text-slate-500">York YMC2 Magnetic Bearing</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {baseData.chillers.map((chillerSpec, idx) => {
            const liveData = realTimeData.power.chillers[idx];
            const isRunning = liveData.status === 'running';
            const loadPercent = isRunning ? (liveData.power / chillerSpec.power * 100) : 0;

            return (
              <ChillerCard
                key={chillerSpec.id}
                spec={chillerSpec}
                liveData={liveData}
                isRunning={isRunning}
                loadPercent={loadPercent}
                index={idx}
              />
            );
          })}
        </div>
      </motion.div>

      {/* Pumps Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-cyan-400 to-cyan-600" />
          <div>
            <h3 className="text-lg font-bold text-white">Pumping Systems</h3>
            <p className="text-sm text-slate-500">VFD-Equipped Variable Flow</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PumpCard
            title="Primary Chilled Water Pumps"
            count={3}
            running={2}
            power={realTimeData.power.primaryPumps}
            flow={realTimeData.flowRates.chilledWater}
            specs="30 kW / 40 HP"
            color="cyan"
          />
          <PumpCard
            title="Condenser Water Pumps"
            count={3}
            running={2}
            power={realTimeData.power.condenserPumps}
            flow={realTimeData.flowRates.condenserWater}
            specs="30 kW / 40 HP"
            color="orange"
          />
        </div>
      </motion.div>

      {/* Cooling Towers */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600" />
          <div>
            <h3 className="text-lg font-bold text-white">Cooling Towers</h3>
            <p className="text-sm text-slate-500">Marley VFD-Equipped</p>
          </div>
        </div>
        <CoolingTowerSection realTimeData={realTimeData} />
      </motion.div>

      {/* System Health */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-purple-400 to-purple-600" />
          <div>
            <h3 className="text-lg font-bold text-white">System Health</h3>
            <p className="text-sm text-slate-500">Diagnostic Overview</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <HealthCard status="healthy" title="Equipment" value="All Normal" detail="No faults" icon={<CheckCircle />} />
          <HealthCard status="warning" title="VFD Utilization" value="Suboptimal" detail="Fixed setpoints" icon={<AlertTriangle />} />
          <HealthCard status="info" title="Efficiency" value={`${realTimeData.efficiency.currentKwPerTon.toFixed(2)} kW/TR`} detail={`Target: 0.57`} icon={<Gauge />} />
          <HealthCard status="healthy" title="AI Status" value="Active" detail={`${realTimeData.aiOptimization.potentialSavings.toFixed(0)}% potential`} icon={<Zap />} />
        </div>
      </motion.div>
    </div>
  );
};

const ChillerCard = ({ spec, liveData, isRunning, loadPercent, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group relative"
    >
      {isRunning && (
        <motion.div
          className="absolute inset-0 rounded-2xl bg-blue-500/20 blur-xl"
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      <div className={`
        relative glass rounded-2xl p-5 border overflow-hidden
        ${isRunning ? 'border-blue-500/30' : 'border-slate-700/50'}
      `}>
        {/* Status indicator */}
        <div className="absolute top-4 right-4">
          <motion.div
            className={`w-3 h-3 rounded-full ${isRunning ? 'bg-emerald-400' : 'bg-slate-600'}`}
            animate={isRunning ? { boxShadow: ['0 0 0 0 rgba(52, 211, 153, 0.4)', '0 0 0 10px rgba(52, 211, 153, 0)'] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>

        <div className="flex items-center space-x-3 mb-4">
          <div className={`p-3 rounded-xl ${isRunning ? 'bg-blue-500/20' : 'bg-slate-800/50'}`}>
            <Droplets className={`w-5 h-5 ${isRunning ? 'text-blue-400' : 'text-slate-500'}`} />
          </div>
          <div>
            <h4 className="font-bold text-white">Chiller {spec.id}</h4>
            <p className="text-xs text-slate-500">{spec.model.split(' ')[0]} {spec.model.split(' ')[1]}</p>
          </div>
        </div>

        {/* Load Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-slate-400">Load</span>
            <span className="text-white font-medium">{loadPercent.toFixed(0)}%</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${loadPercent}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{ boxShadow: isRunning ? '0 0 20px rgba(59, 130, 246, 0.5)' : 'none' }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-2 rounded-lg bg-slate-800/50">
            <p className="text-[10px] uppercase text-slate-500">Power</p>
            <p className="text-lg font-bold text-white">{liveData.power.toFixed(0)} <span className="text-xs text-slate-400">kW</span></p>
          </div>
          <div className="p-2 rounded-lg bg-slate-800/50">
            <p className="text-[10px] uppercase text-slate-500">Efficiency</p>
            <p className="text-lg font-bold text-emerald-400">{spec.efficiency} <span className="text-xs text-slate-400">kW/TR</span></p>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-700/50 flex items-center justify-between text-xs">
          <span className="text-slate-500">Installed {spec.year}</span>
          <span className={`px-2 py-1 rounded-full ${isRunning ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
            {liveData.status.toUpperCase()}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const PumpCard = ({ title, count, running, power, flow, specs, color }) => {
  const colors = {
    cyan: { border: 'border-cyan-500/30', bg: 'from-cyan-500/10', text: 'text-cyan-400', dot: 'border-cyan-400' },
    orange: { border: 'border-orange-500/30', bg: 'from-orange-500/10', text: 'text-orange-400', dot: 'border-orange-400' }
  };
  const c = colors[color];

  return (
    <motion.div whileHover={{ y: -4 }} className="relative group">
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${c.bg} to-transparent blur-xl opacity-0 group-hover:opacity-50 transition-opacity`} />
      <div className={`relative glass rounded-2xl p-5 border ${c.border}`}>
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-bold text-white text-sm">{title}</h4>
          <div className="flex space-x-1">
            {Array.from({ length: count }).map((_, i) => (
              <motion.div
                key={i}
                className={`w-3 h-3 rounded-full border-2 ${i < running ? c.dot : 'border-slate-600'}`}
                animate={i < running ? { rotate: 360 } : {}}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                {i < running && <div className={`w-1 h-1 rounded-full ${color === 'cyan' ? 'bg-cyan-400' : 'bg-orange-400'} mt-0.5 ml-0.5`} />}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <p className="text-[10px] uppercase text-slate-500">Running</p>
            <p className="text-xl font-bold text-white">{running}<span className="text-sm text-slate-400">/{count}</span></p>
          </div>
          <div>
            <p className="text-[10px] uppercase text-slate-500">Power</p>
            <p className={`text-xl font-bold ${c.text}`}>{power.toFixed(0)} <span className="text-xs">kW</span></p>
          </div>
          <div>
            <p className="text-[10px] uppercase text-slate-500">Flow</p>
            <p className="text-xl font-bold text-white">{flow.toFixed(0)} <span className="text-xs text-slate-400">GPM</span></p>
          </div>
        </div>

        <div className="text-xs text-slate-500 flex items-center justify-between">
          <span>{specs}</span>
          <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400">VFD</span>
        </div>
      </div>
    </motion.div>
  );
};

const CoolingTowerSection = ({ realTimeData }) => {
  return (
    <div className="glass rounded-2xl p-6 border border-slate-700/50">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Tower Grid */}
        <div className="md:col-span-2">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Tower Status (9 Units)</p>
          <div className="grid grid-cols-9 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((tower) => {
              const isActive = tower <= 6;
              return (
                <motion.div
                  key={tower}
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center border ${
                    isActive
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-slate-800/50 border-slate-700/30'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  animate={isActive ? { borderColor: ['rgba(16, 185, 129, 0.3)', 'rgba(16, 185, 129, 0.6)', 'rgba(16, 185, 129, 0.3)'] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <motion.div
                    animate={isActive ? { rotate: 360 } : {}}
                    transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                  >
                    <Wind className={`w-3 h-3 ${isActive ? 'text-emerald-400' : 'text-slate-600'}`} />
                  </motion.div>
                  <span className={`text-[8px] mt-0.5 ${isActive ? 'text-emerald-400' : 'text-slate-600'}`}>{tower}</span>
                </motion.div>
              );
            })}
          </div>
          <div className="flex items-center space-x-4 mt-3 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-slate-400">Active (6)</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-slate-600" />
              <span className="text-slate-400">Standby (3)</span>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="space-y-3">
          <p className="text-xs text-slate-500 uppercase tracking-wider">Performance</p>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Total Power</span>
              <span className="text-white font-bold">{realTimeData.power.coolingTowers.toFixed(1)} kW</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">CWST</span>
              <span className="text-cyan-400 font-bold">{realTimeData.temperatures.cwst.toFixed(1)}°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">CWRT</span>
              <span className="text-orange-400 font-bold">{realTimeData.temperatures.cwrt.toFixed(1)}°C</span>
            </div>
          </div>
        </div>

        {/* Ambient Conditions */}
        <div className="space-y-3">
          <p className="text-xs text-slate-500 uppercase tracking-wider">Ambient</p>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Dry Bulb</span>
              <span className="text-amber-400 font-bold">{realTimeData.temperatures.ambient.toFixed(1)}°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Wet Bulb</span>
              <span className="text-emerald-400 font-bold">{realTimeData.temperatures.wetBulb.toFixed(1)}°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Approach</span>
              <span className="text-white font-bold">{(realTimeData.temperatures.cwst - realTimeData.temperatures.wetBulb).toFixed(1)}°C</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HealthCard = ({ status, title, value, detail, icon }) => {
  const statusConfig = {
    healthy: { bg: 'from-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', icon: 'text-emerald-400' },
    warning: { bg: 'from-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', icon: 'text-amber-400' },
    info: { bg: 'from-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', icon: 'text-blue-400' }
  };
  const s = statusConfig[status];

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.02 }}
      className={`glass rounded-xl p-4 border ${s.border} bg-gradient-to-br ${s.bg} to-transparent`}
    >
      <div className={`w-8 h-8 rounded-lg bg-slate-800/50 flex items-center justify-center mb-3 ${s.icon}`}>
        {React.cloneElement(icon, { className: 'w-4 h-4' })}
      </div>
      <p className="text-xs text-slate-500">{title}</p>
      <p className={`text-sm font-bold ${s.text}`}>{value}</p>
      <p className="text-[10px] text-slate-500 mt-1">{detail}</p>
    </motion.div>
  );
};

export default EquipmentStatus;
