const routes = [
  { routeId: 'R101', routeName: 'City Center Express', stops: ['Home Stop', 'Market', 'Office Park'] },
  { routeId: 'R202', routeName: 'North-South Link', stops: ['Station A', 'Station B', 'Station C'] },
];

let delayCache = {}; 

function simulateLiveFeed() {
  return routes.map(route => {
    const rand = Math.random();
    let delay = 0;
    let status = 'on_time';

    if (delayCache[route.routeId] !== undefined) {
      delay = delayCache[route.routeId] + (Math.random() * 2 - 1);
      delay = Math.max(-3, Math.min(15, delay));
    } else {
      if (rand < 0.7) { delay = 0; status = 'on_time'; }
      else if (rand < 0.9) { delay = Math.floor(Math.random() * 12) + 1; status = 'delayed'; }
      else { delay = -(Math.floor(Math.random() * 3) + 1); status = 'early'; }
    }

    delayCache[route.routeId] = delay;
    status = delay > 2 ? 'delayed' : delay < -1 ? 'early' : 'on_time';

    const now = new Date();
    const eta = new Date(now.getTime() + (delay + 7) * 60000);

    return {
      routeId: route.routeId,
      routeName: route.routeName,
      busId: `BUS-${route.routeId}-01`,
      delayMinutes: Math.round(delay),
      status,
      estimatedArrival: eta.toISOString(),
      eta_display: eta.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      speed: Math.floor(Math.random() * 20) + 20, 
      passengerLoad: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
      coordinates: {
        lat: 20.2961 + (Math.random() * 0.01 - 0.005),
        lng: 85.8245 + (Math.random() * 0.01 - 0.005)
      }
    };
  });
}

module.exports = { simulateLiveFeed, routes };