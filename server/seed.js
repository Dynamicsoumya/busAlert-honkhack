const mongoose = require('mongoose');
const dotenv = require('dotenv');
const BusRoute = require('./models/BusRoute');
dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await BusRoute.deleteMany({});
  await BusRoute.insertMany([
    {
      routeId: 'R101',
      routeName: 'City Center Express',
      stops: [
        { stopId: 'S1', stopName: 'Home Stop', scheduledTime: '08:22', coordinates: { lat: 20.296, lng: 85.824 } },
        { stopId: 'S2', stopName: 'Market', scheduledTime: '08:30', coordinates: { lat: 20.300, lng: 85.830 } },
        { stopId: 'S3', stopName: 'Office Park', scheduledTime: '08:45', coordinates: { lat: 20.310, lng: 85.840 } },
      ],
      frequency: 15,
      operatingHours: { start: '06:00', end: '22:00' }
    },
    {
      routeId: 'R202',
      routeName: 'North-South Link',
      stops: [
        { stopId: 'S4', stopName: 'Station A', scheduledTime: '08:15', coordinates: { lat: 20.285, lng: 85.820 } },
        { stopId: 'S5', stopName: 'Station B', scheduledTime: '08:28', coordinates: { lat: 20.292, lng: 85.828 } },
        { stopId: 'S6', stopName: 'Station C', scheduledTime: '08:40', coordinates: { lat: 20.305, lng: 85.835 } },
      ],
      frequency: 20,
      operatingHours: { start: '07:00', end: '21:00' }
    }
  ]);
  console.log('✅ Seeded!');
  mongoose.disconnect();
});