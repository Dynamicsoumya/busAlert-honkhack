const express = require('express');
const router = express.Router();
const { simulateLiveFeed } = require('../utils/simulator');
const BusTrip = require('../models/BusTrip');

router.get('/live', (req, res) => {
  const data = simulateLiveFeed();
  res.json({ success: true, timestamp: new Date(), buses: data });
});

router.get('/:routeId', (req, res) => {
  const data = simulateLiveFeed();
  const bus = data.find(b => b.routeId === req.params.routeId);
  if (!bus) return res.status(404).json({ success: false, msg: 'Route not found' });
  res.json({ success: true, bus });
});

module.exports = router;