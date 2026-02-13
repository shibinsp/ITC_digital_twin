import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IndianRupee, TrendingUp, Leaf, Calendar, Target, Calculator, PiggyBank, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ComposedChart, Line, Area } from 'recharts';

const SavingsProjection = ({ monthlySavings, baseData }) => {
  const [savingsRate, setSavingsRate] = useState(10);

  // Calculate metrics based on savings rate
  const annualSavingsKWh = Math.round(baseData.annualConsumption * (savingsRate / 100));
  const annualSavingsINR = Math.round(annualSavingsKWh * baseData.tariff);
  const co2Reduction = Math.round(annualSavingsKWh * 0.82 / 1000); // kg CO2 per kWh in India

  // 5-year projection
  const fiveYearProjection = Array.from({ length: 5 }, (_, i) => {
    const year = i + 1;
    const cumulativeSavings = annualSavingsINR * year;
    const energySaved = annualSavingsKWh * year;
    return {
      year: `Year ${year}`,
      annual: annualSavingsINR,
      cumulative: cumulativeSavings,
      energy: energySaved
    };
  });

  return (
    <div className="space-y-6">
      {/* Hero Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 bg-gradient-to-br from-emerald-900/30 to-slate-900/50 border border-emerald-500/20 col-span-1 md:col-span-2"
        >
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center">
              <IndianRupee className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Annual Savings (Phase I)</p>
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold text-emerald-400">
                  {(annualSavingsINR / 100000).toFixed(2)}
                </span>
                <span className="text-xl text-emerald-400/70">Lakh INR</span>
              </div>
              <p className="text-sm text-slate-500 mt-1">
                {annualSavingsKWh.toLocaleString()} kWh/year saved
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 bg-gradient-to-br from-amber-900/30 to-slate-900/50 border border-amber-500/20"
        >
          <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-3">
            <Target className="w-6 h-6 text-amber-400" />
          </div>
          <p className="text-sm text-slate-400">Guaranteed</p>
          <p className="text-3xl font-bold text-amber-400">{savingsRate}%+</p>
          <p className="text-xs text-slate-500 mt-1">Minimum commitment</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 bg-gradient-to-br from-green-900/30 to-slate-900/50 border border-green-500/20"
        >
          <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-3">
            <Leaf className="w-6 h-6 text-green-400" />
          </div>
          <p className="text-sm text-slate-400">CO₂ Reduction</p>
          <p className="text-3xl font-bold text-green-400">{co2Reduction}</p>
          <p className="text-xs text-slate-500 mt-1">Tons/year</p>
        </motion.div>
      </div>

      {/* Savings Calculator */}
      <div className="glass-card p-6 bg-gradient-to-b from-slate-800/30 to-slate-900/50 border border-slate-700/30">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white flex items-center">
            <Calculator className="w-5 h-5 text-blue-400 mr-2" />
            Savings Calculator
          </h3>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-400">Savings Rate:</span>
            <input
              type="range"
              min="10"
              max="25"
              value={savingsRate}
              onChange={(e) => setSavingsRate(Number(e.target.value))}
              className="w-32 accent-blue-500"
            />
            <span className="text-lg font-bold text-blue-400 w-12">{savingsRate}%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Monthly Breakdown Chart */}
          <div>
            <p className="text-sm text-slate-400 mb-4">Monthly Energy Comparison</p>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlySavings}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 10 }} />
                  <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 10 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                    formatter={(value) => [`${value.toLocaleString()} kWh`, '']}
                  />
                  <Bar dataKey="baseline" name="Baseline" fill="#475569" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="optimized" name="Optimized" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Savings Breakdown */}
          <div>
            <p className="text-sm text-slate-400 mb-4">Annual Financial Impact</p>
            <div className="space-y-4">
              <div className="p-4 bg-slate-800/50 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-400">Current Annual Cost</span>
                  <span className="text-xl font-bold text-white">
                    ₹{(baseData.annualConsumption * baseData.tariff / 10000000).toFixed(2)} Cr
                  </span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-500 to-amber-500 rounded-full" style={{ width: '100%' }} />
                </div>
              </div>

              <div className="p-4 bg-emerald-900/20 rounded-xl border border-emerald-500/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-emerald-400">Projected Savings</span>
                  <span className="text-xl font-bold text-emerald-400">
                    ₹{(annualSavingsINR / 100000).toFixed(2)} Lakh
                  </span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${savingsRate}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              <div className="p-4 bg-blue-900/20 rounded-xl border border-blue-500/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-blue-400">5-Year Total Savings</span>
                  <span className="text-xl font-bold text-blue-400">
                    ₹{(annualSavingsINR * 5 / 10000000).toFixed(2)} Cr
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {(annualSavingsKWh * 5 / 1000000).toFixed(2)} GWh energy saved
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Year Projection */}
      <div className="glass-card p-6 bg-gradient-to-b from-slate-800/30 to-slate-900/50 border border-slate-700/30">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
          <TrendingUp className="w-5 h-5 text-cyan-400 mr-2" />
          5-Year Cumulative Savings Projection
        </h3>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={fiveYearProjection}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="year" stroke="#64748b" tick={{ fill: '#64748b' }} />
              <YAxis
                yAxisId="left"
                stroke="#64748b"
                tick={{ fill: '#64748b' }}
                tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#64748b"
                tick={{ fill: '#64748b' }}
                tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                formatter={(value, name) => {
                  if (name === 'cumulative') return [`₹${(value / 100000).toFixed(2)} Lakh`, 'Cumulative Savings'];
                  if (name === 'energy') return [`${(value / 1000000).toFixed(2)} GWh`, 'Energy Saved'];
                  return [value, name];
                }}
              />
              <Bar yAxisId="left" dataKey="cumulative" name="Cumulative Savings" fill="#10b981" radius={[4, 4, 0, 0]}>
                {fiveYearProjection.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`rgba(16, 185, 129, ${0.4 + index * 0.15})`} />
                ))}
              </Bar>
              <Line yAxisId="right" type="monotone" dataKey="energy" name="Energy Saved" stroke="#06b6d4" strokeWidth={3} dot={{ fill: '#06b6d4', r: 6 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ROI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-6 bg-gradient-to-br from-purple-900/30 to-slate-900/50 border border-purple-500/20">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Payback Period</p>
              <p className="text-2xl font-bold text-purple-400">12-18 Months</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">Based on Phase I implementation costs</p>
        </div>

        <div className="glass-card p-6 bg-gradient-to-br from-cyan-900/30 to-slate-900/50 border border-cyan-500/20">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
              <PiggyBank className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">10-Year NPV</p>
              <p className="text-2xl font-bold text-cyan-400">₹1.5+ Cr</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">Net Present Value at 8% discount rate</p>
        </div>

        <div className="glass-card p-6 bg-gradient-to-br from-amber-900/30 to-slate-900/50 border border-amber-500/20">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Phase II Potential</p>
              <p className="text-2xl font-bold text-amber-400">15-25%</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">With physical tuning interventions</p>
        </div>
      </div>
    </div>
  );
};

export default SavingsProjection;
