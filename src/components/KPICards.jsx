import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Thermometer, Droplets, Gauge, TrendingDown, IndianRupee, Leaf, Target } from 'lucide-react';

const KPICards = ({ realTimeData, baseData }) => {
  const cards = [
    {
      title: 'Total Power',
      value: realTimeData.power.total.toFixed(0),
      unit: 'kW',
      icon: <Zap className="w-5 h-5" />,
      color: 'blue',
      subtext: `${realTimeData.load.current.toFixed(0)}% Load`,
      trend: -12.5,
      glowColor: 'rgba(59, 130, 246, 0.4)'
    },
    {
      title: 'Cooling Output',
      value: realTimeData.load.coolingTons.toFixed(0),
      unit: 'TR',
      icon: <Droplets className="w-5 h-5" />,
      color: 'cyan',
      subtext: `Capacity: ${realTimeData.load.capacity} TR`,
      glowColor: 'rgba(6, 182, 212, 0.4)'
    },
    {
      title: 'System Efficiency',
      value: realTimeData.efficiency.currentKwPerTon.toFixed(2),
      unit: 'kW/TR',
      icon: <Gauge className="w-5 h-5" />,
      color: 'emerald',
      subtext: `Optimal: ${realTimeData.efficiency.optimalKwPerTon} kW/TR`,
      trend: -8.3,
      glowColor: 'rgba(16, 185, 129, 0.4)'
    },
    {
      title: 'Chilled Water',
      value: realTimeData.temperatures.chwst.toFixed(1),
      unit: '°C',
      icon: <Thermometer className="w-5 h-5" />,
      color: 'sky',
      subtext: `ΔT: ${realTimeData.efficiency.deltaT.toFixed(1)}°C`,
      glowColor: 'rgba(14, 165, 233, 0.4)'
    },
    {
      title: 'Guaranteed',
      value: '10',
      unit: '%+',
      icon: <Target className="w-5 h-5" />,
      color: 'amber',
      subtext: 'Phase I Savings',
      isHighlight: true,
      glowColor: 'rgba(251, 191, 36, 0.4)'
    },
    {
      title: 'Annual Savings',
      value: '23.7',
      unit: 'L INR',
      icon: <IndianRupee className="w-5 h-5" />,
      color: 'green',
      subtext: '~241,000 kWh/year',
      glowColor: 'rgba(34, 197, 94, 0.4)'
    },
    {
      title: 'CO₂ Reduction',
      value: (241000 * 0.82 / 1000).toFixed(0),
      unit: 'Tons/yr',
      icon: <Leaf className="w-5 h-5" />,
      color: 'teal',
      subtext: 'Environmental Impact',
      glowColor: 'rgba(20, 184, 166, 0.4)'
    },
    {
      title: 'AI Potential',
      value: realTimeData.aiOptimization.potentialSavings.toFixed(0),
      unit: '%',
      icon: <TrendingDown className="w-5 h-5" />,
      color: 'purple',
      subtext: 'Real-time Analysis',
      glowColor: 'rgba(168, 85, 247, 0.4)'
    }
  ];

  const colorConfig = {
    blue: {
      gradient: 'from-blue-500/20 via-blue-500/10 to-transparent',
      border: 'border-blue-500/20 hover:border-blue-500/40',
      icon: 'from-blue-500 to-blue-600',
      text: 'text-blue-400',
      glow: 'group-hover:shadow-blue-500/25'
    },
    cyan: {
      gradient: 'from-cyan-500/20 via-cyan-500/10 to-transparent',
      border: 'border-cyan-500/20 hover:border-cyan-500/40',
      icon: 'from-cyan-500 to-cyan-600',
      text: 'text-cyan-400',
      glow: 'group-hover:shadow-cyan-500/25'
    },
    emerald: {
      gradient: 'from-emerald-500/20 via-emerald-500/10 to-transparent',
      border: 'border-emerald-500/20 hover:border-emerald-500/40',
      icon: 'from-emerald-500 to-emerald-600',
      text: 'text-emerald-400',
      glow: 'group-hover:shadow-emerald-500/25'
    },
    sky: {
      gradient: 'from-sky-500/20 via-sky-500/10 to-transparent',
      border: 'border-sky-500/20 hover:border-sky-500/40',
      icon: 'from-sky-500 to-sky-600',
      text: 'text-sky-400',
      glow: 'group-hover:shadow-sky-500/25'
    },
    amber: {
      gradient: 'from-amber-500/20 via-amber-500/10 to-transparent',
      border: 'border-amber-500/20 hover:border-amber-500/40',
      icon: 'from-amber-500 to-amber-600',
      text: 'text-amber-400',
      glow: 'group-hover:shadow-amber-500/25'
    },
    green: {
      gradient: 'from-green-500/20 via-green-500/10 to-transparent',
      border: 'border-green-500/20 hover:border-green-500/40',
      icon: 'from-green-500 to-green-600',
      text: 'text-green-400',
      glow: 'group-hover:shadow-green-500/25'
    },
    teal: {
      gradient: 'from-teal-500/20 via-teal-500/10 to-transparent',
      border: 'border-teal-500/20 hover:border-teal-500/40',
      icon: 'from-teal-500 to-teal-600',
      text: 'text-teal-400',
      glow: 'group-hover:shadow-teal-500/25'
    },
    purple: {
      gradient: 'from-purple-500/20 via-purple-500/10 to-transparent',
      border: 'border-purple-500/20 hover:border-purple-500/40',
      icon: 'from-purple-500 to-purple-600',
      text: 'text-purple-400',
      glow: 'group-hover:shadow-purple-500/25'
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
      {cards.map((card, index) => {
        const colors = colorConfig[card.color];

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.05, type: 'spring', stiffness: 100 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative"
          >
            {/* Glow effect on hover */}
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${card.glowColor}, transparent 70%)`,
                filter: 'blur(20px)',
              }}
            />

            <div className={`
              relative glass rounded-2xl p-4 h-full
              border ${colors.border}
              transition-all duration-300
              group-hover:shadow-2xl ${colors.glow}
              overflow-hidden
            `}>
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-50`} />

              {/* Shimmer effect */}
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100" />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <motion.div
                    className={`p-2.5 rounded-xl bg-gradient-to-br ${colors.icon} shadow-lg`}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="text-white">
                      {card.icon}
                    </div>
                  </motion.div>

                  {card.trend && (
                    <motion.div
                      className="flex items-center space-x-1 px-2 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.05 + 0.3 }}
                    >
                      <TrendingDown className="w-3 h-3 text-emerald-400" />
                      <span className="text-[10px] font-bold text-emerald-400">{Math.abs(card.trend)}%</span>
                    </motion.div>
                  )}
                </div>

                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-medium mb-1">{card.title}</p>

                <div className="flex items-baseline space-x-1">
                  <motion.span
                    key={card.value}
                    initial={{ opacity: 0.5, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-2xl font-bold ${colors.text}`}
                    style={{ textShadow: `0 0 30px ${card.glowColor}` }}
                  >
                    {card.value}
                  </motion.span>
                  <span className="text-sm text-slate-400 font-medium">{card.unit}</span>
                </div>

                <p className="text-[10px] text-slate-500 mt-1.5">{card.subtext}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default KPICards;
