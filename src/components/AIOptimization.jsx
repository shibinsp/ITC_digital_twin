import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, TrendingDown, Zap, Thermometer, Gauge, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const AIOptimization = ({ realTimeData, trendData }) => {
  const optimizations = [
    {
      parameter: 'Chilled Water Supply Temp (CHWST)',
      current: `${realTimeData.temperatures.chwst.toFixed(1)}°C`,
      optimal: `${realTimeData.aiOptimization.suggestedCHWST}°C`,
      impact: '2-4% savings per 1°C increase',
      status: 'optimizing',
      savings: 3.2
    },
    {
      parameter: 'Condenser Water Supply Temp (CWST)',
      current: `${realTimeData.temperatures.cwst.toFixed(1)}°C`,
      optimal: `${realTimeData.aiOptimization.suggestedCWST}°C`,
      impact: 'Lower condensing pressure',
      status: 'optimizing',
      savings: 2.8
    },
    {
      parameter: 'Chilled Water ΔT',
      current: `${realTimeData.efficiency.deltaT.toFixed(1)}°C`,
      optimal: '6.5°C - 8.0°C',
      impact: 'Reduced pump energy (cubic law)',
      status: 'monitoring',
      savings: 4.1
    },
    {
      parameter: 'Chiller Staging',
      current: '2 Chillers Fixed',
      optimal: 'Dynamic PLR Optimization',
      impact: 'Peak efficiency operation',
      status: 'optimizing',
      savings: 2.4
    }
  ];

  return (
    <div className="space-y-6">
      {/* AI Status Header */}
      <div className="glass-card p-6 bg-gradient-to-r from-blue-900/30 via-purple-900/20 to-cyan-900/30 border border-blue-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25"
              animate={{
                boxShadow: ['0 10px 40px rgba(59, 130, 246, 0.25)', '0 10px 60px rgba(139, 92, 246, 0.35)', '0 10px 40px rgba(59, 130, 246, 0.25)']
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Brain className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <h2 className="text-2xl font-bold text-white">AI Model Predictive Control</h2>
              <p className="text-slate-400">Neural Network-based Digital Twin Optimization</p>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="text-center">
              <p className="text-sm text-slate-400">Prediction Accuracy</p>
              <p className="text-3xl font-bold text-emerald-400">99.2%</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-slate-400">Current Savings</p>
              <p className="text-3xl font-bold text-gradient">{realTimeData.aiOptimization.potentialSavings.toFixed(1)}%</p>
            </div>
            <motion.div
              className="px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-lg"
              animate={{ borderColor: ['rgba(16, 185, 129, 0.3)', 'rgba(16, 185, 129, 0.6)', 'rgba(16, 185, 129, 0.3)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-emerald-400 font-medium">ACTIVE</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Optimization Parameters */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 bg-gradient-to-b from-slate-800/30 to-slate-900/50 border border-slate-700/30">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Lightbulb className="w-5 h-5 text-amber-400 mr-2" />
            Active Optimizations
          </h3>

          <div className="space-y-4">
            {optimizations.map((opt, idx) => (
              <motion.div
                key={opt.parameter}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-medium text-white">{opt.parameter}</p>
                    <p className="text-xs text-slate-500 mt-1">{opt.impact}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    opt.status === 'optimizing'
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-slate-700 text-slate-400'
                  }`}>
                    {opt.status.toUpperCase()}
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 mb-1">Current</p>
                    <p className="text-lg font-semibold text-amber-400">{opt.current}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600" />
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 mb-1">AI Optimal</p>
                    <p className="text-lg font-semibold text-emerald-400">{opt.optimal}</p>
                  </div>
                  <div className="flex-1 text-right">
                    <p className="text-xs text-slate-500 mb-1">Savings</p>
                    <p className="text-lg font-semibold text-cyan-400">+{opt.savings}%</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Real-time Optimization Chart */}
        <div className="glass-card p-6 bg-gradient-to-b from-slate-800/30 to-slate-900/50 border border-slate-700/30">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <TrendingDown className="w-5 h-5 text-emerald-400 mr-2" />
            Optimization Impact (24h)
          </h3>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis
                  dataKey="time"
                  stroke="#64748b"
                  tick={{ fill: '#64748b', fontSize: 10 }}
                />
                <YAxis
                  stroke="#64748b"
                  tick={{ fill: '#64748b', fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px'
                  }}
                />
                <ReferenceLine
                  y={280}
                  stroke="#ef4444"
                  strokeDasharray="5 5"
                  label={{ value: 'Baseline', fill: '#ef4444', fontSize: 10 }}
                />
                <Line
                  type="monotone"
                  dataKey="optimized"
                  name="AI Optimized"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="power"
                  name="Current"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* MPC Algorithm Details */}
      <div className="glass-card p-6 bg-gradient-to-b from-slate-800/30 to-slate-900/50 border border-slate-700/30">
        <h3 className="text-lg font-semibold text-white mb-6">How MPC Works</h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              step: 1,
              title: 'Data Collection',
              description: 'Real-time sensor data from BMS including temperatures, flows, power consumption',
              icon: <Cpu className="w-6 h-6" />,
              color: 'blue'
            },
            {
              step: 2,
              title: 'Digital Twin Prediction',
              description: 'ANN model predicts system behavior across thousands of control combinations',
              icon: <Brain className="w-6 h-6" />,
              color: 'purple'
            },
            {
              step: 3,
              title: 'Global Optimization',
              description: 'Search algorithm finds minimum kW/TR while respecting comfort constraints',
              icon: <Gauge className="w-6 h-6" />,
              color: 'cyan'
            },
            {
              step: 4,
              title: 'Setpoint Command',
              description: 'Optimal setpoints sent to BMS for automatic implementation',
              icon: <CheckCircle2 className="w-6 h-6" />,
              color: 'emerald'
            }
          ].map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative"
            >
              <div className={`p-4 bg-${item.color}-900/20 border border-${item.color}-500/20 rounded-xl`}>
                <div className={`w-10 h-10 rounded-lg bg-${item.color}-500/20 flex items-center justify-center text-${item.color}-400 mb-3`}>
                  {item.icon}
                </div>
                <div className="text-xs text-slate-500 mb-1">Step {item.step}</div>
                <h4 className="font-semibold text-white mb-2">{item.title}</h4>
                <p className="text-xs text-slate-400">{item.description}</p>
              </div>
              {idx < 3 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2">
                  <ArrowRight className="w-4 h-4 text-slate-600" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Key Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: 'Predictive Control',
            value: 'Hours Ahead',
            description: 'Weather and load forecasting enables proactive optimization',
            icon: <Brain className="w-6 h-6" />,
            color: 'purple'
          },
          {
            title: 'Non-Intrusive',
            value: 'Zero Downtime',
            description: 'Software-only deployment via BMS integration',
            icon: <Zap className="w-6 h-6" />,
            color: 'amber'
          },
          {
            title: 'Guaranteed ROI',
            value: '10%+ Savings',
            description: 'Performance-backed commitment from month one',
            icon: <TrendingDown className="w-6 h-6" />,
            color: 'emerald'
          }
        ].map((benefit) => (
          <div
            key={benefit.title}
            className={`glass-card p-5 bg-gradient-to-b from-${benefit.color}-900/20 to-slate-900/50 border border-${benefit.color}-500/20`}
          >
            <div className={`w-12 h-12 rounded-xl bg-${benefit.color}-500/20 flex items-center justify-center text-${benefit.color}-400 mb-4`}>
              {benefit.icon}
            </div>
            <h4 className="font-semibold text-white">{benefit.title}</h4>
            <p className={`text-2xl font-bold text-${benefit.color}-400 my-2`}>{benefit.value}</p>
            <p className="text-sm text-slate-400">{benefit.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIOptimization;
