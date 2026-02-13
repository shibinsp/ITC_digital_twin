import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2, Circle, Clock, Shield, Database, Brain,
  Eye, Rocket, BarChart3, Settings, Wrench, Target
} from 'lucide-react';

const ProjectTimeline = () => {
  const phase1Milestones = [
    {
      phase: 0,
      title: 'Initial Setup & Validation',
      duration: '2 Weeks',
      status: 'pending',
      icon: <Shield className="w-5 h-5" />,
      activities: [
        'Site survey and infrastructure assessment',
        'Secure IoT gateway connection to BMS',
        'Data stream integrity validation',
        'Security review and compliance check'
      ],
      deliverables: 'Validated data access and secure integration pathway'
    },
    {
      phase: 1,
      title: 'Digital Twin Development',
      duration: '6 Weeks',
      status: 'pending',
      icon: <Brain className="w-5 h-5" />,
      activities: [
        'Historical data analysis and preprocessing',
        'ANN/MPC model training and calibration',
        'Digital Twin creation for ITC plant',
        'Scenario testing and validation'
      ],
      deliverables: 'High-fidelity predictive model with 99%+ accuracy'
    },
    {
      phase: 2,
      title: 'Shadow Run & Verification',
      duration: '4 Weeks',
      status: 'pending',
      icon: <Eye className="w-5 h-5" />,
      activities: [
        'AI runs in "shadow mode"',
        'Calculate optimal setpoints vs current BMS',
        'Validate model accuracy in real conditions',
        'Prove stability before autonomous engagement'
      ],
      deliverables: 'Documented proof of concept with real-time data'
    },
    {
      phase: 3,
      title: 'Autonomous Deployment',
      duration: '1 Week',
      status: 'pending',
      icon: <Rocket className="w-5 h-5" />,
      activities: [
        'Go-live decision and approval',
        'AI granted supervisory control',
        'Optimized setpoints sent to BMS',
        'Real-time monitoring enabled'
      ],
      deliverables: 'Live autonomous AI control operational'
    },
    {
      phase: 4,
      title: 'Performance Monitoring & Tuning',
      duration: '12 Weeks',
      status: 'pending',
      icon: <BarChart3 className="w-5 h-5" />,
      activities: [
        'Continuous algorithmic refinement',
        'Performance verification vs baseline',
        '10% savings guarantee validation',
        'Comprehensive documentation'
      ],
      deliverables: 'Verified savings report and optimization insights'
    }
  ];

  const phase2Interventions = [
    {
      title: 'Variable Primary Flow (VPF) Optimization',
      description: 'Physical inspection, recalibration, and modification of chilled water network for true VPF operation',
      impact: 'Maximize exponential VFD pump savings',
      targetDeltaT: '5.5°C - 8.5°C'
    },
    {
      title: 'Waterside Economizer (WSE) Study',
      description: 'Engineering and financial feasibility study for free cooling during low WBT periods',
      impact: 'Drastic reduction in chiller energy during shoulder seasons',
      targetDeltaT: null
    },
    {
      title: 'Targeted Component Retrofit',
      description: 'Heat exchanger cleaning/replacement, impeller optimization, sensor calibration',
      impact: '10-20% efficiency gains on affected components',
      targetDeltaT: null
    }
  ];

  return (
    <div className="space-y-6">
      {/* Phase I Timeline */}
      <div className="glass-card p-6 bg-gradient-to-b from-slate-800/30 to-slate-900/50 border border-slate-700/30">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-white">Phase I: Non-Intrusive AI Optimization</h3>
            <p className="text-slate-400 mt-1">6-Month Implementation Timeline</p>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
            <Target className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-semibold">Guaranteed 10%+ Savings</span>
          </div>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500 to-emerald-500" />

          <div className="space-y-6">
            {phase1Milestones.map((milestone, idx) => (
              <motion.div
                key={milestone.phase}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-14"
              >
                {/* Timeline Node */}
                <div className={`absolute left-0 w-11 h-11 rounded-full flex items-center justify-center ${
                  milestone.status === 'completed'
                    ? 'bg-emerald-500'
                    : milestone.status === 'in_progress'
                    ? 'bg-blue-500 animate-pulse'
                    : 'bg-slate-700 border-2 border-slate-600'
                }`}>
                  {milestone.status === 'completed' ? (
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  ) : (
                    <span className="text-white font-bold">{milestone.phase}</span>
                  )}
                </div>

                {/* Content Card */}
                <div className={`p-5 rounded-xl border ${
                  milestone.status === 'in_progress'
                    ? 'bg-blue-900/20 border-blue-500/30'
                    : 'bg-slate-800/50 border-slate-700/30'
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        milestone.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                        milestone.status === 'in_progress' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-slate-700/50 text-slate-400'
                      }`}>
                        {milestone.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{milestone.title}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          <span className="text-xs text-slate-500">{milestone.duration}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      milestone.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                      milestone.status === 'in_progress' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-slate-700 text-slate-400'
                    }`}>
                      {milestone.status === 'completed' ? 'Completed' :
                       milestone.status === 'in_progress' ? 'In Progress' : 'Upcoming'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-2">Key Activities</p>
                      <ul className="space-y-1">
                        {milestone.activities.map((activity, i) => (
                          <li key={i} className="text-sm text-slate-300 flex items-start">
                            <Circle className="w-1.5 h-1.5 text-slate-500 mt-2 mr-2 flex-shrink-0" />
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-2">Deliverables</p>
                      <p className="text-sm text-cyan-400">{milestone.deliverables}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Phase II Preview */}
      <div className="glass-card p-6 bg-gradient-to-b from-amber-900/20 to-slate-900/50 border border-amber-500/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-white">Phase II: Physical Tuning & Deep Efficiency</h3>
            <p className="text-slate-400 mt-1">Strategic Long-Term Interventions</p>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 bg-amber-500/20 rounded-lg border border-amber-500/30">
            <Target className="w-5 h-5 text-amber-400" />
            <span className="text-amber-400 font-semibold">15-25% Total Savings</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {phase2Interventions.map((intervention, idx) => (
            <motion.div
              key={intervention.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/30"
            >
              <div className="flex items-center space-x-2 mb-3">
                <Wrench className="w-5 h-5 text-amber-400" />
                <h4 className="font-semibold text-white text-sm">{intervention.title}</h4>
              </div>
              <p className="text-xs text-slate-400 mb-3">{intervention.description}</p>
              <div className="pt-3 border-t border-slate-700/50">
                <p className="text-xs text-emerald-400">{intervention.impact}</p>
                {intervention.targetDeltaT && (
                  <p className="text-xs text-blue-400 mt-1">Target ΔT: {intervention.targetDeltaT}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30">
          <p className="text-sm text-slate-300">
            <span className="text-amber-400 font-semibold">Phase II Rationale:</span> Leverages granular operational data collected during Phase I to identify precise mechanical constraints limiting further efficiency gains. AI diagnostics enable targeted, cost-effective physical modifications rather than broad-stroke engineering assumptions.
          </p>
        </div>
      </div>

      {/* Budget Structure */}
      <div className="glass-card p-6 bg-gradient-to-b from-slate-800/30 to-slate-900/50 border border-slate-700/30">
        <h3 className="text-lg font-semibold text-white mb-6">Investment Structure</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-900/20 rounded-xl border border-blue-500/20">
            <div className="flex items-center space-x-2 mb-3">
              <Settings className="w-5 h-5 text-blue-400" />
              <span className="text-xs text-blue-400 font-medium">CAPEX</span>
            </div>
            <h4 className="font-semibold text-white">Setup & Integration Fee</h4>
            <p className="text-xs text-slate-400 mt-2">
              One-time engineering charge covering BMS integration, data pipeline setup, and custom ML model development
            </p>
            <p className="text-sm text-blue-400 mt-3">Fixed Fee (Upfront)</p>
          </div>

          <div className="p-4 bg-purple-900/20 rounded-xl border border-purple-500/20">
            <div className="flex items-center space-x-2 mb-3">
              <Database className="w-5 h-5 text-purple-400" />
              <span className="text-xs text-purple-400 font-medium">OPEX</span>
            </div>
            <h4 className="font-semibold text-white">Annual Software License</h4>
            <p className="text-xs text-slate-400 mt-2">
              24/7 cloud hosting, data processing, platform licensing, weather integration, and AI maintenance
            </p>
            <p className="text-sm text-purple-400 mt-3">Fixed Annual Subscription</p>
          </div>

          <div className="p-4 bg-emerald-900/20 rounded-xl border border-emerald-500/20">
            <div className="flex items-center space-x-2 mb-3">
              <BarChart3 className="w-5 h-5 text-emerald-400" />
              <span className="text-xs text-emerald-400 font-medium">OPEX</span>
            </div>
            <h4 className="font-semibold text-white">Performance Fee</h4>
            <p className="text-xs text-slate-400 mt-2">
              Share of verified savings achieved above the 10% guaranteed reduction
            </p>
            <p className="text-sm text-emerald-400 mt-3">Consumption-Based (Quarterly)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectTimeline;
