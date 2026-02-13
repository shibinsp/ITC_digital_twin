import { useState, useEffect } from 'react';

// Base values from the ITC proposal
const BASE_DATA = {
  // Annual consumption in kWh
  annualConsumption: 2410612,
  // Energy tariff INR/kWh
  tariff: 9.85,
  // Component breakdown
  components: {
    chillers: { annual: 1834021, percentage: 76.08 },
    condenserPumps: { annual: 273056, percentage: 11.33 },
    primaryPumps: { annual: 226768, percentage: 9.41 },
    coolingTowers: { annual: 76767, percentage: 3.18 }
  },
  // Equipment specifications
  chillers: [
    { id: 1, model: 'York YMC2-S1389AA', power: 400, efficiency: 0.57, year: 2016 },
    { id: 2, model: 'York YMC2-S1389AA', power: 400, efficiency: 0.59, year: 2016 },
    { id: 3, model: 'York YMC2-S1389AA', power: 400, efficiency: 0.61, year: 2017 }
  ],
  // Savings projections
  guaranteedSavings: 0.10, // 10%
  phase2Savings: 0.25 // Up to 25%
};

// Generate random variation within a range
const vary = (base, percentage = 0.05) => {
  const variation = base * percentage;
  return base + (Math.random() - 0.5) * 2 * variation;
};

// Generate simulated real-time data
const generateRealTimeData = () => {
  const hour = new Date().getHours();
  const isBusinessHours = hour >= 8 && hour <= 20;
  const loadFactor = isBusinessHours ? 0.85 + Math.random() * 0.10 : 0.60 + Math.random() * 0.15;

  return {
    timestamp: new Date().toISOString(),

    // Current power readings (kW)
    power: {
      total: vary(280 * loadFactor, 0.08),
      chillers: [
        { id: 1, power: vary(120 * loadFactor, 0.1), status: 'running' },
        { id: 2, power: vary(100 * loadFactor, 0.1), status: 'running' },
        { id: 3, power: 0, status: 'standby' }
      ],
      condenserPumps: vary(32 * loadFactor, 0.05),
      primaryPumps: vary(26 * loadFactor, 0.05),
      coolingTowers: vary(9 * loadFactor, 0.08)
    },

    // Temperature readings (°C)
    temperatures: {
      chwst: vary(7.5, 0.03), // Chilled Water Supply Temp
      chwrt: vary(12.3, 0.04), // Chilled Water Return Temp
      cwst: vary(29.5, 0.05), // Condenser Water Supply Temp
      cwrt: vary(34.2, 0.04), // Condenser Water Return Temp
      ambient: vary(32, 0.08), // Ambient Temperature
      wetBulb: vary(26, 0.06) // Wet Bulb Temperature
    },

    // Flow rates (USGPM)
    flowRates: {
      chilledWater: vary(900, 0.02),
      condenserWater: vary(1100, 0.03)
    },

    // Efficiency metrics
    efficiency: {
      currentKwPerTon: vary(0.72, 0.08),
      optimalKwPerTon: 0.57,
      cop: vary(4.8, 0.05), // Coefficient of Performance
      deltaT: vary(4.8, 0.04) // Temperature differential
    },

    // Load metrics
    load: {
      current: loadFactor * 100,
      coolingTons: vary(380 * loadFactor, 0.05),
      capacity: 450
    },

    // AI optimization suggestions
    aiOptimization: {
      suggestedCHWST: 8.2,
      suggestedCWST: 28.5,
      potentialSavings: vary(12, 0.1), // Percentage
      status: 'optimizing'
    }
  };
};

// Generate historical trend data
const generateTrendData = () => {
  const data = [];
  const now = new Date();

  for (let i = 23; i >= 0; i--) {
    const time = new Date(now - i * 3600000);
    const hour = time.getHours();
    const isBusinessHours = hour >= 8 && hour <= 20;
    const loadFactor = isBusinessHours ? 0.80 + Math.random() * 0.15 : 0.55 + Math.random() * 0.15;

    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      hour: hour,
      power: Math.round(vary(280 * loadFactor, 0.1)),
      baseline: Math.round(280 * loadFactor * 1.12), // 12% higher baseline
      optimized: Math.round(280 * loadFactor * 0.90), // 10% savings
      load: Math.round(loadFactor * 100),
      efficiency: Number(vary(0.72, 0.08).toFixed(2))
    });
  }

  return data;
};

// Monthly savings projection
const generateMonthlySavings = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const seasonalFactors = [0.8, 0.85, 0.9, 0.95, 1.0, 1.0, 1.0, 1.0, 0.95, 0.9, 0.85, 0.8];

  return months.map((month, idx) => {
    const baseConsumption = (BASE_DATA.annualConsumption / 12) * seasonalFactors[idx];
    const savings = baseConsumption * 0.12; // 12% average savings

    return {
      month,
      baseline: Math.round(baseConsumption),
      optimized: Math.round(baseConsumption - savings),
      savings: Math.round(savings),
      savingsINR: Math.round(savings * BASE_DATA.tariff)
    };
  });
};

export const useSimulatedData = (updateInterval = 2000) => {
  const [realTimeData, setRealTimeData] = useState(generateRealTimeData());
  const [trendData, setTrendData] = useState(generateTrendData());
  const [monthlySavings, setMonthlySavings] = useState(generateMonthlySavings());

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(generateRealTimeData());
    }, updateInterval);

    return () => clearInterval(interval);
  }, [updateInterval]);

  // Update trend data every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setTrendData(generateTrendData());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return {
    realTimeData,
    trendData,
    monthlySavings,
    baseData: BASE_DATA
  };
};

export default useSimulatedData;
