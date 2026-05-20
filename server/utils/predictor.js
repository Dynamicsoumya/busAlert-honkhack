const historicalDelays = {
  'monday':    { '08:00-09:00': 4.2, '09:00-10:00': 2.1 },
  'tuesday':   { '08:00-09:00': 3.8, '09:00-10:00': 1.9 },
  'wednesday': { '08:00-09:00': 5.1, '09:00-10:00': 2.4 },
  'thursday':  { '08:00-09:00': 3.5, '09:00-10:00': 1.7 },
  'friday':    { '08:00-09:00': 6.3, '09:00-10:00': 3.2 },
  'saturday':  { '08:00-09:00': 1.2, '09:00-10:00': 0.8 },
  'sunday':    { '08:00-09:00': 0.5, '09:00-10:00': 0.3 },
};

function getTimeSlot(hour) {
  if (hour >= 8 && hour < 9) return '08:00-09:00';
  if (hour >= 9 && hour < 10) return '09:00-10:00';
  return null;
}

function getDayName(date) {
  return ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'][date.getDay()];
}

function predictDelay(routeId, targetTime) {
  const date = new Date(targetTime);
  const day = getDayName(date);
  const slot = getTimeSlot(date.getHours());

  const baseDelay = historicalDelays[day]?.[slot] ?? 2.0;

  const weatherFactor = Math.random() > 0.8 ? 1.5 : 1.0; 


  const hour = date.getHours();
  const trafficFactor = (hour >= 8 && hour <= 9) ? 1.3 : 1.0; 

  const predictedDelay = baseDelay * weatherFactor * trafficFactor;

  return {
    predictedDelayMinutes: Math.round(predictedDelay * 10) / 10,
    confidence: weatherFactor === 1.0 ? 'high' : 'medium',
    factors: {
      historical: baseDelay,
      weather: weatherFactor > 1 ? 'rain_risk' : 'clear',
      traffic: trafficFactor > 1 ? 'peak_hour' : 'normal'
    },
    recommendation: predictedDelay > 5
      ? `Leave ${Math.ceil(predictedDelay + 3)} mins early`
      : predictedDelay > 2
      ? `Leave ${Math.ceil(predictedDelay)} mins early to be safe`
      : 'Bus likely on time — leave as planned'
  };
}

module.exports = { predictDelay };