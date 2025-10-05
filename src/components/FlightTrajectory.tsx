import { TechnicalPanel } from './TechnicalPanel';

export function FlightTrajectory() {
  // Trajectory data points
  const trajectoryPoints = [
    { x: 50, y: 400, alt: 0 },
    { x: 100, y: 350, alt: 200 },
    { x: 150, y: 280, alt: 500 },
    { x: 200, y: 200, alt: 800 },
    { x: 250, y: 120, alt: 1200 },
    { x: 300, y: 80, alt: 1500 },
    { x: 350, y: 60, alt: 1800 },
    { x: 400, y: 50, alt: 2000 }, // Apogee
    { x: 450, y: 70, alt: 1800 },
    { x: 500, y: 120, alt: 1500 },
    { x: 550, y: 200, alt: 1200 },
    { x: 600, y: 300, alt: 800 },
    { x: 650, y: 380, alt: 400 },
    { x: 700, y: 400, alt: 0 } // Landing
  ];

  const currentPosition = 6; // Current point in trajectory

  return (
    <TechnicalPanel title="FLIGHT TRAJECTORY" className="h-full">
      <div className="relative h-96 bg-slate-900/50 rounded border border-slate-700 overflow-hidden">
        {/* Grid */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-mission-cyan" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Ground line */}
        <svg className="absolute inset-0 w-full h-full">
          <line x1="0" y1="400" x2="800" y2="400" stroke="currentColor" strokeWidth="2" className="text-slate-600" />
          <text x="10" y="395" className="text-xs fill-slate-400">Ground Level</text>
        </svg>

        {/* Trajectory path */}
        <svg className="absolute inset-0 w-full h-full">
          {/* Planned trajectory */}
          <path
            d={`M ${trajectoryPoints.map(p => `${p.x},${p.y}`).join(' L ')}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="5,5"
            className="text-slate-500"
          />
          
          {/* Actual trajectory (up to current position) */}
          <path
            d={`M ${trajectoryPoints.slice(0, currentPosition + 1).map(p => `${p.x},${p.y}`).join(' L ')}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-mission-cyan"
          />
          
          {/* Trajectory points */}
          {trajectoryPoints.map((point, index) => (
            <g key={index}>
              <circle
                cx={point.x}
                cy={point.y}
                r={index <= currentPosition ? 4 : 2}
                fill="currentColor"
                className={index <= currentPosition ? 'text-mission-cyan' : 'text-slate-500'}
              />
              {index === currentPosition && (
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-mission-orange animate-pulse"
                />
              )}
            </g>
          ))}
          
          {/* Altitude labels */}
          {[0, 3, 7, 10, 13].map(index => (
            <text
              key={index}
              x={trajectoryPoints[index].x}
              y={trajectoryPoints[index].y - 15}
              className="text-xs fill-slate-400 font-mono"
              textAnchor="middle"
            >
              {trajectoryPoints[index].alt}m
            </text>
          ))}
          
          {/* Phase labels */}
          <text x="80" y="30" className="text-xs fill-mission-cyan font-mono">ASCENT</text>
          <text x="400" y="30" className="text-xs fill-mission-orange font-mono">APOGEE</text>
          <text x="600" y="30" className="text-xs fill-mission-green font-mono">DESCENT</text>
        </svg>

        {/* Current position indicator */}
        <div className="absolute bottom-4 left-4 bg-slate-800/80 p-2 rounded border border-slate-600">
          <div className="text-xs font-mono text-slate-400">CURRENT ALT</div>
          <div className="text-lg font-mono text-mission-cyan">
            {trajectoryPoints[currentPosition]?.alt}m
          </div>
        </div>

        {/* Velocity vector */}
        <div className="absolute bottom-4 right-4 bg-slate-800/80 p-2 rounded border border-slate-600">
          <div className="text-xs font-mono text-slate-400">VELOCITY</div>
          <div className="text-lg font-mono text-mission-orange">23.4 m/s</div>
        </div>
      </div>

      {/* Mission phases */}
      <div className="mt-4 grid grid-cols-4 gap-2">
        {[
          { phase: 'LAUNCH', active: false, time: '00:00' },
          { phase: 'ASCENT', active: true, time: '01:45' },
          { phase: 'APOGEE', active: false, time: '--:--' },
          { phase: 'RECOVERY', active: false, time: '--:--' }
        ].map((phase, index) => (
          <div key={index} className={`p-2 rounded border text-center ${
            phase.active 
              ? 'bg-mission-cyan/20 border-mission-cyan text-mission-cyan' 
              : 'bg-slate-800/50 border-slate-600 text-slate-400'
          }`}>
            <div className="text-xs font-mono">{phase.phase}</div>
            <div className="text-xs">{phase.time}</div>
          </div>
        ))}
      </div>
    </TechnicalPanel>
  );
}