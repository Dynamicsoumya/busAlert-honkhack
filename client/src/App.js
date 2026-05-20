import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:5000/api';
const WS  = 'ws://localhost:5000';

export default function App() {
  const [buses, setBuses] = useState([]);
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [routeId, setRouteId] = useState('R101');
  const [wsStatus, setWsStatus] = useState('connecting');
  const ws = useRef(null);

  // WebSocket live updates
  useEffect(() => {
    ws.current = new WebSocket(WS);
    ws.current.onopen = () => setWsStatus('live');
    ws.current.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      if (msg.type === 'live_update') setBuses(msg.data);
    };
    ws.current.onclose = () => setWsStatus('disconnected');
    return () => ws.current?.close();
  }, []);

  // Initial fetch
  useEffect(() => {
    axios.get(`${API}/buses/live`).then(r => setBuses(r.data.buses));
  }, []);

  const checkCommute = async () => {
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/commute/check`, {
        routeId,
        myStop: 'Home Stop',
        scheduledTime: new Date().toISOString()
      });
      setAdvice(data.commuter_advice);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const urgencyColor = {
    critical: '#ff3b3b',
    high: '#ff9500',
    moderate: '#ffcc00',
    relaxed: '#34c759'
  };

  return (
    <div className="app">
      <header>
        <div className="logo">🚌 BusAlert Pro</div>
        <span className={`ws-badge ${wsStatus}`}>
          {wsStatus === 'live' ? '● LIVE' : '○ Connecting...'}
        </span>
      </header>

      <section className="commute-check">
        <h2>Will Priya make her bus?</h2>
        <div className="row">
          <select value={routeId} onChange={e => setRouteId(e.target.value)}>
            <option value="R101">R101 — City Center Express</option>
            <option value="R202">R202 — North-South Link</option>
          </select>
          <button onClick={checkCommute} disabled={loading}>
            {loading ? 'Checking...' : 'Check Now'}
          </button>
        </div>

        {advice && (
          <div className="advice-card" style={{ borderColor: urgencyColor[advice.urgency] }}>
            <div className="action">{advice.action}</div>
            <div className="meta">
              <span>ETA: <b>{advice.eta}</b></span>
              <span>Delay: <b>{advice.delay} min</b></span>
              <span>Status: <b className={advice.status}>{advice.status.replace('_', ' ')}</b></span>
            </div>
          </div>
        )}
      </section>

      <section className="live-feed">
        <h3>Live Bus Feed</h3>
        <div className="bus-grid">
          {buses.map(bus => (
            <div key={bus.routeId} className={`bus-card ${bus.status}`}>
              <div className="bus-header">
                <span className="route-id">{bus.routeId}</span>
                <span className={`status-pill ${bus.status}`}>
                  {bus.status === 'on_time' ? 'ON TIME' :
                   bus.status === 'delayed' ? `+${bus.delayMinutes}m LATE` : 'EARLY'}
                </span>
              </div>
              <div className="bus-name">{bus.routeName}</div>
              <div className="bus-eta">Arrives: <b>{bus.eta_display}</b></div>
              <div className="bus-meta">
                <span>🚀 {bus.speed} km/h</span>
                <span>👥 {bus.passengerLoad} load</span>
              </div>
              <div className="load-bar">
                <div
                  className="load-fill"
                  style={{
                    width: bus.passengerLoad === 'high' ? '90%' :
                           bus.passengerLoad === 'medium' ? '55%' : '25%'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}