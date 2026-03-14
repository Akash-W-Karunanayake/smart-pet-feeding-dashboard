// Simulated data engine for Rocky (Golden Labrador, 28kg)
const PET_PROFILE = {
  name: 'Rocky',
  breed: 'Golden Labrador',
  weight: 28,
  age: 3,
  avatar: '🐕',
  targetPerMeal: { breakfast: 120, lunch: 100, dinner: 120 },
};

// Generate random number within range
const rand = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max + 1));

// Generate last N days of feeding data
function generateFeedingHistory(days = 90) {
  const history = [];
  const now = new Date();

  for (let d = days - 1; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const dateStr = date.toISOString().split('T')[0];
    const dayOfWeek = date.getDay();

    // Meals: breakfast, lunch, dinner
    const meals = ['breakfast', 'lunch', 'dinner'];
    const mealTimes = [7, 12, 18];

    meals.forEach((meal, i) => {
      const target = PET_PROFILE.targetPerMeal[meal];
      // Simulate realistic variation: ±20% with occasional low days
      let consumed;
      const isLowDay = Math.random() < 0.08;
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      if (isLowDay) {
        consumed = Math.round(target * rand(0.5, 0.7));
      } else if (isWeekend) {
        consumed = Math.round(target * rand(0.9, 1.1));
      } else {
        consumed = Math.round(target * rand(0.8, 1.05));
      }

      const dispensed = target;
      const leftover = Math.max(0, dispensed - consumed);
      const hour = mealTimes[i] + (Math.random() < 0.3 ? randInt(-1, 1) : 0);
      const minute = randInt(0, 59);
      const duration = randInt(180, 420); // 3-7 minutes in seconds

      history.push({
        date: dateStr,
        meal,
        hour: Math.max(5, Math.min(22, hour)),
        minute,
        dispensed,
        consumed,
        leftover,
        duration,
        dayOfWeek,
        temperature: Math.round(rand(24, 33) * 10) / 10,
        humidity: Math.round(rand(55, 80) * 10) / 10,
      });
    });
  }
  return history;
}

// Generate current sensor readings
function generateSensorData() {
  return {
    bowlWeight: Math.round(rand(0, 150) * 10) / 10,
    hopperLevel: randInt(20, 95),
    temperature: Math.round(rand(24, 32) * 10) / 10,
    humidity: Math.round(rand(58, 75) * 10) / 10,
    petPresent: Math.random() > 0.6,
    deviceOnline: true,
    wifiStrength: randInt(-55, -30),
    lastSync: new Date(),
    uptime: `${randInt(1, 15)}d ${randInt(0, 23)}h`,
    sensors: {
      loadCell: true,
      ultrasonic: true,
      pir: true,
      dht22: true,
      camera: true,
    },
  };
}

// Latest feeding event
function generateLatestFeeding() {
  const now = new Date();
  const hour = now.getHours();
  let meal, mealHour;

  if (hour < 10) {
    meal = 'Breakfast';
    mealHour = 7;
  } else if (hour < 15) {
    meal = 'Lunch';
    mealHour = 12;
  } else {
    meal = 'Dinner';
    mealHour = 18;
  }

  const target = meal === 'Lunch' ? 100 : 120;
  const consumed = Math.round(target * rand(0.78, 1.02));

  return {
    meal,
    time: `Today ${mealHour > 12 ? mealHour - 12 : mealHour}:${String(randInt(0, 59)).padStart(2, '0')} ${mealHour >= 12 ? 'PM' : 'AM'}`,
    consumed,
    dispensed: target,
    duration: `${randInt(3, 6)}m ${randInt(10, 55)}s`,
    behaviorLabel: consumed / target > 0.85 ? 'Normal' : 'Slightly Reduced',
    confidence: randInt(75, 95),
  };
}

// ML classification data
function generateMLClassification() {
  const labels = ['Normal', 'Reduced Appetite', 'Overeating', 'Irregular Pattern'];
  const weights = [0.7, 0.15, 0.1, 0.05];
  const r = Math.random();
  let cumulative = 0;
  let label = labels[0];
  for (let i = 0; i < weights.length; i++) {
    cumulative += weights[i];
    if (r < cumulative) {
      label = labels[i];
      break;
    }
  }

  const confidenceRanges = {
    'Normal': [78, 95],
    'Reduced Appetite': [55, 82],
    'Overeating': [60, 85],
    'Irregular Pattern': [45, 70],
  };
  const [cMin, cMax] = confidenceRanges[label];
  const confidence = randInt(cMin, cMax);

  const features = [
    { name: 'Eating consistency', value: rand(0.5, 1), description: 'Stable meal times across 7 days' },
    { name: 'Portion consumption', value: rand(0.4, 0.95), description: `Within ${randInt(5, 20)}% of target` },
    { name: 'Activity pattern', value: rand(0.3, 0.9), description: 'Regular PIR trigger intervals' },
    { name: 'Weight trend', value: rand(0.2, 0.8), description: 'Bowl weight pattern stability' },
    { name: 'Environmental factors', value: rand(0.1, 0.6), description: `Temperature ${randInt(25, 32)}°C impact` },
  ].sort((a, b) => b.value - a.value);

  return { label, confidence, features };
}

// Recommendations
function generateRecommendations() {
  return [
    {
      id: 1,
      type: 'optimize',
      severity: 'green',
      title: 'Optimize lunch portions',
      body: `Rocky left 15g at lunch 4 of the last 7 days. Consider reducing lunch portion from 100g to 85g.`,
      action: 'Apply This Change',
      actionData: { meal: 'lunch', from: 100, to: 85 },
    },
    {
      id: 2,
      type: 'monitor',
      severity: 'amber',
      title: 'Monitor evening eating speed',
      body: `Rocky's dinner eating speed increased by 18% this week. This could indicate increased hunger or competition anxiety.`,
      action: 'Set Reminder',
      actionData: null,
    },
    {
      id: 3,
      type: 'optimize',
      severity: 'green',
      title: 'Schedule timing looks optimal',
      body: `Rocky's feeding times align well with activity patterns. Morning feeding at 7:00 AM shows the highest consumption rate (96% average).`,
      action: null,
      actionData: null,
    },
  ];
}

// Generate weekly heatmap data (7 days x 24 hours)
function generateHeatmapData() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = [];

  days.forEach((day, di) => {
    for (let h = 0; h < 24; h++) {
      let value = 0;
      // Feeding peaks around 7am, 12pm, 6pm
      if (h >= 6 && h <= 8) value = rand(60, 130);
      else if (h >= 11 && h <= 13) value = rand(40, 110);
      else if (h >= 17 && h <= 19) value = rand(55, 125);
      else if (h >= 5 && h <= 20) value = rand(0, 15);
      else value = 0;

      // Weekend variation
      if (di >= 5) {
        if (h >= 8 && h <= 10) value = rand(50, 120);
        if (h >= 6 && h <= 7) value *= 0.3;
      }

      data.push({ day, hour: h, value: Math.round(value) });
    }
  });
  return data;
}

// Schedule config
const DEFAULT_SCHEDULE = {
  mode: 'automatic',
  meals: [
    { id: 1, name: 'Breakfast', time: '07:00', portion: 120 },
    { id: 2, name: 'Lunch', time: '12:00', portion: 100 },
    { id: 3, name: 'Dinner', time: '18:00', portion: 120 },
  ],
};

export {
  PET_PROFILE,
  generateFeedingHistory,
  generateSensorData,
  generateLatestFeeding,
  generateMLClassification,
  generateRecommendations,
  generateHeatmapData,
  DEFAULT_SCHEDULE,
  rand,
  randInt,
};
