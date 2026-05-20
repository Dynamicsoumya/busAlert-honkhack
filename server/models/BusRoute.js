const mongoose = require('mongoose');

const busRouteSchema = new mongoose.Schema({
  routeId: { type: String, required: true, unique: true },
  routeName: String,
  stops: [
    {
      stopId: String,
      stopName: String,
      scheduledTime: String,
      coordinates: { lat: Number, lng: Number }
    }
  ],
  frequency: Number,
  operatingHours: { start: String, end: String }
});

module.exports = mongoose.model('BusRoute', busRouteSchema);