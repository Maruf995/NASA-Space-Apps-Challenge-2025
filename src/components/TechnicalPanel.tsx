import { ReactNode } from 'react';

interface TechnicalPanelProps {
  title: string;
  value?: string | number;
  unit?: string;
  status?: 'online' | 'warning' | 'error' | 'offline';
  children?: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function TechnicalPanel({ 
  title, 
  value, 
  unit, 
  status = 'online', 
  children, 
  className = '',
  size = 'md'
}: TechnicalPanelProps) {
  const statusColors = {
    online: 'border-mission-green text-mission-green',
    warning: 'border-mission-yellow text-mission-yellow',
    error: 'border-mission-red text-mission-red',
    offline: 'border-slate-500 text-slate-500'
  };

  const sizeClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  };

  return (
    <div className={`tech-panel rounded ${sizeClasses[size]} ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
          {title}
        </h3>
        <div className={`w-2 h-2 rounded-full ${status === 'online' ? 'bg-mission-green' : 
                        status === 'warning' ? 'bg-mission-yellow' : 
                        status === 'error' ? 'bg-mission-red' : 'bg-slate-500'} 
                        ${status === 'online' ? 'animate-pulse' : ''}`} />
      </div>
      
      {value !== undefined && (
        <div className="mb-3">
          <span className={`text-2xl font-mono font-bold ${statusColors[status]}`}>
            {value}
          </span>
          {unit && (
            <span className="text-sm text-slate-400 ml-1">{unit}</span>
          )}
        </div>
      )}
      
      {children}
    </div>
  );
}