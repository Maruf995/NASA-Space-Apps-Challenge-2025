import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div 
      className={`
        tech-panel rounded p-4
        ${hover ? 'transition-all duration-300 hover:border-mission-cyan/50 hover:shadow-lg hover:shadow-mission-cyan/10' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}