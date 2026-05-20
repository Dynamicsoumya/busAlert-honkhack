const express = require('express');
const router = express.Router();
const { simulateLiveFeed } = require('../utils/simulator');
const { predictDelay } = require('../utils/predictor');

router.post('/check', (req, res) => {
  const { routeId, myStop, scheduledTime } = req.body;

  const liveBuses = simulateLiveFeed();
  const bus = liveBuses.find(b => b.routeId === routeId);
  const prediction = predictDelay(routeId, scheduledTime || new Date().toISOString());

  if (!bus) return res.status(404).json({ success: false, msg: 'Route not found' });

  const delayMins = bus.delayMinutes;
  const isDelayed = bus.status === 'delayed';
  const isEarly = bus.status === 'early';

  let action, urgency;
  if (isEarly) {
    action = '🚨 BUS IS EARLY! Leave RIGHT NOW!';
    urgency = 'critical';
  } else if (delayMins > 8) {
    action = `✅ Bus is ${delayMins} mins late. You have time. Leave in ${delayMins - 3} mins.`;
    urgency = 'relaxed';
  } else if (delayMins > 3) {
    action = `⚡ Bus delayed ${delayMins} mins. Leave soon — don't relax too much.`;
    urgency = 'moderate';
  } else {
    action = '🏃 Bus is ON TIME. Leave NOW!';
    urgency = 'high';
  }

  res.json({
    success: true,
    live: bus,
    prediction,
    commuter_advice: {
      action,
      urgency,
      eta: bus.eta_display,
      delay: delayMins,
      status: bus.status
    }
  });
});

module.exports = router;