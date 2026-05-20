const mongoose = require('mongoose');

const busTripSchema = new mongoose.Schema({
  routeId: String,
  busId: String,
  currentStop: String,
  nextStop: String,
  estimatedArrival: Date,
  delayMinutes: { type: Number, default: 0 },
  speed: Number, 
  passengerLoad: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['on_time', 'delayed', 'early', 'cancelled'], default: 'on_time' },
  timestamp: { type: Date, default: Date.now },
  coordinates: { lat: Number, lng: Number }
});

module.exports = mongoose.model('BusTrip', busTripSchema);