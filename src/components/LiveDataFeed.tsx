import { useState, useEffect } from 'react';
import { TechnicalPanel } from './TechnicalPanel';

interface DataPoint {
  timestamp: string;
  altitude: number;
  velocity: number;
  pressure: number;
  temperature: number;
  battery: number;
  signal: number;
}

export function LiveDataFeed() {
  const [currentData, setCurrentData] = useState<DataPoint>({
    timestamp: new Date().toISOString(),
    altitude: 0,
    velocity: 0,
    pressure: 1013.25,
    temperature: 20,
    battery: 100,
    signal: 95
  });

  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setCurrentData(prev => ({
        timestamp: new Date().toISOString(),
        altitude: Math.max(0, prev.altitude + (Math.random() - 0.3) * 50),
        velocity: Math.max(-100, Math.min(100, prev.velocity + (Math.random() - 0.5) * 20)),
        pressure: Math.max(200, prev.pressure + (Math.random() - 0.5) * 5),
        temperature: Math.max(-50, Math.min(50, prev.temperature + (Math.random() - 0.5) * 2)),
        battery: Math.max(0, prev.battery - Math.random() * 0.1),
        signal: Math.max(0, Math.min(100, prev.signal + (Math.random() - 0.5) * 10))
      }));
    }, 500);

    return () => clearInterval(interval);
  }, [isLive]);

  const getStatus = (value: number, min: number, max: number) => {
    if (value < min * 0.8 || value > max * 1.2) return 'error';
    if (value < min || value > max) return 'warning';
    return 'online';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-mono text-mission-cyan">LIVE TELEMETRY</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400">
            {currentData.timestamp.split('T')[1].split('.')[0]}
          </span>
          <button
            onClick={() => setIsLive(!isLive)}
            className={`w-3 h-3 rounded-full ${isLive 
              ? 'bg-mission-green animate-pulse' 
              : 'bg-slate-500'}`}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <TechnicalPanel
          title="ALTITUDE"
          value={currentData.altitude.toFixed(1)}
          unit="m"
          status={getStatus(currentData.altitude, 0, 2000)}
          size="sm"
        />
        
        <TechnicalPanel
          title="VELOCITY"
          value={currentData.velocity.toFixed(1)}
          unit="m/s"
          status={getStatus(Math.abs(currentData.velocity), 0, 50)}
          size="sm"
        />
        
        <TechnicalPanel
          title="PRESSURE"
          value={currentData.pressure.toFixed(2)}
          unit="hPa"
          status={getStatus(currentData.pressure, 300, 1013)}
          size="sm"
        />
        
        <TechnicalPanel
          title="TEMP"
          value={currentData.temperature.toFixed(1)}
          unit="°C"
          status={getStatus(currentData.temperature, -20, 40)}
          size="sm"
        />
        
        <TechnicalPanel
          title="BATTERY"
          value={currentData.battery.toFixed(1)}
          unit="%"
          status={getStatus(currentData.battery, 20, 100)}
          size="sm"
        />
        
        <TechnicalPanel
          title="SIGNAL"
          value={currentData.signal.toFixed(0)}
          unit="%"
          status={getStatus(currentData.signal, 50, 100)}
          size="sm"
        />
      </div>
    </div>
  );
}