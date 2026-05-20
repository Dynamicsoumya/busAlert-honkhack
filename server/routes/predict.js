const express = require('express');
const router = express.Router();
const { predictDelay } = require('../utils/predictor');

router.post('/', (req, res) => {
  const { routeId, scheduledTime } = req.body;
  if (!routeId || !scheduledTime) {
    return res.status(400).json({ success: false, msg: 'routeId and scheduledTime required' });
  }
  const prediction = predictDelay(routeId, scheduledTime);
  res.json({ success: true, routeId, scheduledTime, prediction });
});

module.exports = router;