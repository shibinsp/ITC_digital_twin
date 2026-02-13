import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp, PieChart as PieIcon, Activity } from 'lucide-react';

const EnergyCharts = ({ trendData, realTimeData, baseData }) => {
  const [activeChart, setActiveChart] = useState('power');

  const pieData = [
    { name: 'Chillers', value: baseData.components.chillers.percentage, color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.5)' },
    { name: 'Condenser Pumps', value: baseData.components.condenserPumps.percentage, color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.5)' },
    { name: 'Primary Pumps', value: baseData.components.primaryPumps.percentage, color: '#10b981', glow: 'rgba(16, 185, 129, 0.5)' },
    { name: 'Cooling Towers', value: baseData.components.coolingTowers.percentage, color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.5)' }
  ];

  const chartTabs = [
    { id: 'power', label: 'Power Trend', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'efficiency', label: 'Efficiency', icon: <Activity className="w-4 h-4" /> },
    { id: 'breakdown', label: 'Breakdown', icon: <PieIcon className="w-4 h-4" /> }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-xl px-4 py-3 border border-slate-700/50 shadow-2xl">
          <p className="text-xs text-slate-400 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-sm text-white font-medium">{entry.value} {entry.name === 'efficiency' ? 'kW/TR' : 'kW'}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />

      <div className="relative glass rounded-3xl p-6 border border-slate-700/50 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-white">Energy Analytics</h3>
            <p className="text-sm text-slate-500">Real-time Performance Metrics</p>
          </div>

          {/* Tab Switcher */}
          <div className="flex space-x-1 p-1 rounded-xl bg-slate-800/50 border border-slate-700/50">
            {chartTabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveChart(tab.id)}
                className={`relative flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeChart === tab.id
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {activeChart === tab.id && (
                  <motion.div
                    layoutId="chartTab"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600/50 to-cyan-600/50 border border-blue-500/30"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab.icon}</span>
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Chart Container */}
        <motion.div
          key={activeChart}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="h-[340px]"
        >
          {activeChart === 'power' && (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="powerGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="baselineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.2}/>
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis
                  dataKey="time"
                  stroke="rgba(148, 163, 184, 0.3)"
                  tick={{ fill: 'rgba(148, 163, 184, 0.6)', fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="rgba(148, 163, 184, 0.3)"
                  tick={{ fill: 'rgba(148, 163, 184, 0.6)', fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  domain={['auto', 'auto']}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }}
                  formatter={(value) => <span className="text-slate-400">{value}</span>}
                />
                <Area
                  type="monotone"
                  dataKey="baseline"
                  name="Baseline (No AI)"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fill="url(#baselineGradient)"
                  strokeDasharray="5 5"
                  dot={false}
                />
                <Area
                  type="monotone"
                  dataKey="power"
                  name="AI Optimized"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fill="url(#powerGradient)"
                  dot={false}
                  filter="url(#glow)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}

          {activeChart === 'efficiency' && (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <defs>
                  <linearGradient id="efficiencyGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#10b981"/>
                    <stop offset="100%" stopColor="#06b6d4"/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis
                  dataKey="time"
                  stroke="rgba(148, 163, 184, 0.3)"
                  tick={{ fill: 'rgba(148, 163, 184, 0.6)', fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="rgba(148, 163, 184, 0.3)"
                  tick={{ fill: 'rgba(148, 163, 184, 0.6)', fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0.5, 1.0]}
                  tickFormatter={(value) => `${value}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="efficiency"
                  name="Current Efficiency"
                  stroke="url(#efficiencyGradient)"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
                />
                {/* Optimal Reference Line */}
                <Line
                  type="monotone"
                  dataKey={() => 0.57}
                  stroke="#f59e0b"
                  strokeWidth={2}
                  strokeDasharray="8 4"
                  dot={false}
                  name="Target (0.57 kW/TR)"
                />
                <Legend
                  wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }}
                  formatter={(value) => <span className="text-slate-400">{value}</span>}
                />
              </LineChart>
            </ResponsiveContainer>
          )}

          {activeChart === 'breakdown' && (
            <div className="flex items-center h-full">
              <div className="w-1/2 relative">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <defs>
                      {pieData.map((entry, index) => (
                        <filter key={index} id={`glow-${index}`}>
                          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      ))}
                    </defs>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={110}
                      paddingAngle={3}
                      dataKey="value"
                      strokeWidth={0}
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          filter={`url(#glow-${index})`}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="glass rounded-lg px-3 py-2 border border-slate-700/50">
                              <p className="text-sm font-medium text-white">{payload[0].name}</p>
                              <p className="text-xs text-slate-400">{payload[0].value}% of total</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center Label */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <p className="text-2xl font-bold text-white">2.41M</p>
                  <p className="text-xs text-slate-400">kWh/year</p>
                </div>
              </div>

              <div className="w-1/2 space-y-3 pl-4">
                {pieData.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:border-slate-600/50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.glow}` }}
                      />
                      <span className="text-sm text-slate-300">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{item.value}%</p>
                      <p className="text-[10px] text-slate-500">
                        {Math.round(baseData.annualConsumption * item.value / 100).toLocaleString()} kWh
                      </p>
                    </div>
                  </motion.div>
                ))}

                <div className="pt-3 mt-3 border-t border-slate-700/50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Annual Cost</span>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gradient-animated">
                        ₹{(baseData.annualConsumption * baseData.tariff / 10000000).toFixed(2)} Cr
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default EnergyCharts;
