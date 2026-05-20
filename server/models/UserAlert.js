const mongoose = require('mongoose');

const userAlertSchema = new mongoose.Schema({
  phone: String,
  routeId: String,
  stopName: String,
  scheduledTime: String,
  notifyMinutesBefore: { type: Number, default: 5 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('UserAlert', userAlertSchema);