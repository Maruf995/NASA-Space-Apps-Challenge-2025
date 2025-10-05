import { TechnicalPanel } from './TechnicalPanel';

interface SystemModule {
  name: string;
  status: 'online' | 'warning' | 'error' | 'offline';
  uptime: string;
  errors: number;
  lastCheck: string;
}

export function SystemStatus() {
  const systems: SystemModule[] = [
    {
      name: 'Flight Computer',
      status: 'online',
      uptime: '02:45:33',
      errors: 0,
      lastCheck: '12:34:56'
    },
    {
      name: 'Communications',
      status: 'online',
      uptime: '02:45:29',
      errors: 2,
      lastCheck: '12:34:55'
    },
    {
      name: 'Power Management',
      status: 'warning',
      uptime: '02:44:12',
      errors: 1,
      lastCheck: '12:34:51'
    },
    {
      name: 'Sensor Array',
      status: 'online',
      uptime: '02:45:33',
      errors: 0,
      lastCheck: '12:34:56'
    },
    {
      name: 'Recovery System',
      status: 'offline',
      uptime: '00:00:00',
      errors: 0,
      lastCheck: '12:30:15'
    },
    {
      name: 'Data Logger',
      status: 'online',
      uptime: '02:45:33',
      errors: 3,
      lastCheck: '12:34:56'
    }
  ];

  return (
    <TechnicalPanel title="SYSTEM STATUS" className="h-full">
      <div className="space-y-3">
        {systems.map((system, index) => (
          <div key={index} className="flex items-center justify-between p-2 bg-slate-800/50 rounded border border-slate-700">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${
                system.status === 'online' ? 'bg-mission-green animate-pulse' :
                system.status === 'warning' ? 'bg-mission-yellow' :
                system.status === 'error' ? 'bg-mission-red animate-pulse' :
                'bg-slate-500'
              }`} />
              <div>
                <div className="text-sm font-mono text-slate-200">{system.name}</div>
                <div className="text-xs text-slate-400">Uptime: {system.uptime}</div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-xs text-slate-400">Errors: {system.errors}</div>
              <div className="text-xs text-slate-500">Last: {system.lastCheck}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-mission-cyan/10 border border-mission-cyan/30 rounded">
        <div className="text-xs font-mono text-mission-cyan mb-1">MISSION PHASE</div>
        <div className="text-sm font-mono text-white">PRE-FLIGHT CHECKOUT</div>
      </div>
    </TechnicalPanel>
  );
}