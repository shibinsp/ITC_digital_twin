import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Zap, ThermometerSun, Clock, Sparkles } from 'lucide-react';

const Header = ({ realTimeData }) => {
  const formatTime = () => {
    return new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const [time, setTime] = React.useState(formatTime());

  React.useEffect(() => {
    const interval = setInterval(() => setTime(formatTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative z-10 px-6 py-4">
      <div className="max-w-[1800px] mx-auto">
        <div className="glass-dark rounded-2xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo & Title */}
            <div className="flex items-center space-x-5">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
              >
                {/* Outer glow ring */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                    filter: 'blur(12px)',
                    opacity: 0.5,
                  }}
                  animate={{
                    opacity: [0.5, 0.8, 0.5],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 flex items-center justify-center shadow-2xl">
                  <Cpu className="w-7 h-7 text-white" />
                  {/* Animated corner dot */}
                  <motion.div
                    className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-900"
                    animate={{
                      boxShadow: ['0 0 0 0 rgba(52, 211, 153, 0.4)', '0 0 0 8px rgba(52, 211, 153, 0)', '0 0 0 0 rgba(52, 211, 153, 0)'],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </motion.div>

              <div>
                <div className="flex items-center space-x-3">
                  <h1 className="text-2xl font-bold text-white">ITC Cooling Plant</h1>
                  <motion.div
                    className="px-2.5 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30"
                    animate={{
                      borderColor: ['rgba(59, 130, 246, 0.3)', 'rgba(6, 182, 212, 0.5)', 'rgba(59, 130, 246, 0.3)'],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-xs font-semibold text-gradient-animated">DIGITAL TWIN</span>
                  </motion.div>
                </div>
                <p className="text-sm text-slate-400 mt-0.5">Enterprise AI/IoT Energy Optimization Platform</p>
              </div>
            </div>

            {/* Live Status Indicators */}
            <div className="hidden lg:flex items-center space-x-4">
              <StatusCard
                icon={<Activity className="w-4 h-4" />}
                label="System"
                value="Online"
                color="emerald"
              />
              <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-700 to-transparent" />
              <StatusCard
                icon={<Zap className="w-4 h-4" />}
                label="Power"
                value={`${realTimeData.power.total.toFixed(0)} kW`}
                color="blue"
              />
              <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-700 to-transparent" />
              <StatusCard
                icon={<ThermometerSun className="w-4 h-4" />}
                label="Ambient"
                value={`${realTimeData.temperatures.ambient.toFixed(1)}°C`}
                color="amber"
              />
              <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-700 to-transparent" />
              <StatusCard
                icon={<Clock className="w-4 h-4" />}
                label="Time"
                value={time}
                color="cyan"
                isTime
              />
            </div>

            {/* AI Status Badge */}
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="absolute inset-0 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(6, 182, 212, 0.3))',
                  filter: 'blur(10px)',
                }}
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="relative glass-light rounded-xl px-5 py-3 flex items-center space-x-3">
                <div className="relative">
                  <motion.div
                    className="w-3 h-3 bg-emerald-400 rounded-full"
                    animate={{
                      boxShadow: ['0 0 0 0 rgba(52, 211, 153, 0.6)', '0 0 0 10px rgba(52, 211, 153, 0)', '0 0 0 0 rgba(52, 211, 153, 0)'],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm font-semibold text-white">AI Optimization</span>
                  </div>
                  <p className="text-xs text-emerald-400/80">Model Predictive Control Active</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  );
};

const StatusCard = ({ icon, label, value, color, isTime }) => {
  const colorMap = {
    emerald: {
      bg: 'from-emerald-500/10 to-emerald-500/5',
      border: 'border-emerald-500/20',
      icon: 'text-emerald-400',
      value: 'text-emerald-400',
      glow: 'shadow-emerald-500/20'
    },
    blue: {
      bg: 'from-blue-500/10 to-blue-500/5',
      border: 'border-blue-500/20',
      icon: 'text-blue-400',
      value: 'text-blue-400',
      glow: 'shadow-blue-500/20'
    },
    amber: {
      bg: 'from-amber-500/10 to-amber-500/5',
      border: 'border-amber-500/20',
      icon: 'text-amber-400',
      value: 'text-amber-400',
      glow: 'shadow-amber-500/20'
    },
    cyan: {
      bg: 'from-cyan-500/10 to-cyan-500/5',
      border: 'border-cyan-500/20',
      icon: 'text-cyan-400',
      value: 'text-cyan-400',
      glow: 'shadow-cyan-500/20'
    }
  };

  const colors = colorMap[color];

  return (
    <motion.div
      className={`flex items-center space-x-3 px-4 py-2 rounded-xl bg-gradient-to-br ${colors.bg} border ${colors.border}`}
      whileHover={{ scale: 1.02, y: -1 }}
    >
      <div className={`p-2 rounded-lg bg-gradient-to-br ${colors.bg} ${colors.icon}`}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">{label}</p>
        <motion.p
          key={value}
          initial={!isTime ? { opacity: 0.5, scale: 0.95 } : {}}
          animate={{ opacity: 1, scale: 1 }}
          className={`text-sm font-bold ${colors.value}`}
        >
          {value}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Header;
