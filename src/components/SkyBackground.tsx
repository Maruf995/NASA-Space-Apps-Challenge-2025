import { useState } from 'react';

export function SkyBackground() {
  // Компонент реалистичного облака
  const Cloud = ({ 
    size = 1, 
    opacity = 0.7, 
    animationDelay = 0, 
    duration = 25,
    top = '20%',
    animationType = 'gentle-drift'
  }: { 
    size?: number; 
    opacity?: number; 
    animationDelay?: number;
    duration?: number;
    top?: string;
    animationType?: string;
  }) => (
    <div 
      className={`absolute pointer-events-none ${animationType}`}
      style={{
        top,
        left: '-200px',
        animationDelay: `${animationDelay}s`,
        animationDuration: `${duration}s`,
        transform: `scale(${size})`,
        opacity,
        zIndex: 1
      }}
    >
      <svg width="120" height="60" viewBox="0 0 120 60" fill="none">
        <g>
          {/* Основное тело облака */}
          <ellipse cx="60" cy="35" rx="35" ry="20" fill="white" fillOpacity="0.9" />
          <ellipse cx="45" cy="30" rx="25" ry="18" fill="white" fillOpacity="0.85" />
          <ellipse cx="75" cy="32" rx="28" ry="16" fill="white" fillOpacity="0.85" />
          
          {/* Дополнительные пушистые части */}
          <ellipse cx="30" cy="38" rx="18" ry="12" fill="white" fillOpacity="0.8" />
          <ellipse cx="90" cy="40" rx="20" ry="14" fill="white" fillOpacity="0.8" />
          <ellipse cx="55" cy="25" rx="15" ry="10" fill="white" fillOpacity="0.75" />
          <ellipse cx="70" cy="22" rx="12" ry="8" fill="white" fillOpacity="0.7" />
          
          {/* Тени для объема */}
          <ellipse cx="62" cy="42" rx="30" ry="15" fill="#E6F3FF" fillOpacity="0.3" />
          <ellipse cx="47" cy="37" rx="20" ry="12" fill="#E6F3FF" fillOpacity="0.25" />
        </g>
      </svg>
    </div>
  );

  // Маленькие облачка
  const SmallCloud = ({ 
    size = 0.6, 
    opacity = 0.6, 
    animationDelay = 0, 
    duration = 35,
    top = '15%'
  }: { 
    size?: number; 
    opacity?: number; 
    animationDelay?: number;
    duration?: number;
    top?: string;
  }) => (
    <div 
      className="absolute pointer-events-none gentle-drift"
      style={{
        top,
        left: '-150px',
        animationDelay: `${animationDelay}s`,
        animationDuration: `${duration}s`,
        transform: `scale(${size})`,
        opacity,
        zIndex: 2
      }}
    >
      <svg width="80" height="40" viewBox="0 0 80 40" fill="none">
        <g>
          <ellipse cx="40" cy="25" rx="22" ry="12" fill="white" fillOpacity="0.9" />
          <ellipse cx="30" cy="22" rx="15" ry="10" fill="white" fillOpacity="0.85" />
          <ellipse cx="50" cy="20" rx="18" ry="8" fill="white" fillOpacity="0.8" />
          <ellipse cx="25" cy="28" rx="12" ry="8" fill="white" fillOpacity="0.75" />
          <ellipse cx="55" cy="30" rx="14" ry="9" fill="white" fillOpacity="0.75" />
        </g>
      </svg>
    </div>
  );

  // Плавающие статичные облака
  const FloatingCloud = ({ 
    size = 0.8, 
    opacity = 0.5, 
    left = '20%',
    top = '25%'
  }: { 
    size?: number; 
    opacity?: number; 
    left?: string;
    top?: string;
  }) => (
    <div 
      className="absolute pointer-events-none cloud-float"
      style={{
        left,
        top,
        transform: `scale(${size})`,
        opacity,
        zIndex: 1
      }}
    >
      <svg width="100" height="50" viewBox="0 0 100 50" fill="none">
        <g>
          <ellipse cx="50" cy="30" rx="28" ry="16" fill="white" fillOpacity="0.8" />
          <ellipse cx="38" cy="26" rx="20" ry="14" fill="white" fillOpacity="0.75" />
          <ellipse cx="62" cy="28" rx="22" ry="12" fill="white" fillOpacity="0.75" />
          <ellipse cx="28" cy="32" rx="14" ry="10" fill="white" fillOpacity="0.7" />
          <ellipse cx="72" cy="34" rx="16" ry="11" fill="white" fillOpacity="0.7" />
        </g>
      </svg>
    </div>
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Дрейфующие большие облака */}
      <Cloud size={1.2} opacity={0.8} animationDelay={0} duration={25} top="10%" />
      <Cloud size={0.9} opacity={0.7} animationDelay={8} duration={30} top="15%" />
      <Cloud size={1.1} opacity={0.75} animationDelay={16} duration={28} top="8%" />
      <Cloud size={0.8} opacity={0.65} animationDelay={24} duration={32} top="18%" />
      <Cloud size={1.3} opacity={0.8} animationDelay={32} duration={26} top="5%" />
      
      {/* Маленькие облачка */}
      <SmallCloud size={0.7} opacity={0.6} animationDelay={4} duration={35} top="12%" />
      <SmallCloud size={0.5} opacity={0.5} animationDelay={12} duration={40} top="8%" />
      <SmallCloud size={0.6} opacity={0.55} animationDelay={20} duration={38} top="16%" />
      <SmallCloud size={0.8} opacity={0.65} animationDelay={28} duration={33} top="6%" />
      
      {/* Статичные плавающие облака для фона */}
      <FloatingCloud size={0.6} opacity={0.4} left="15%" top="20%" />
      <FloatingCloud size={0.8} opacity={0.3} left="70%" top="12%" />
      <FloatingCloud size={0.5} opacity={0.35} left="45%" top="25%" />
      <FloatingCloud size={0.7} opacity={0.25} left="85%" top="18%" />
      <FloatingCloud size={0.4} opacity={0.3} left="25%" top="8%" />
      <FloatingCloud size={0.9} opacity={0.2} left="60%" top="5%" />
    </div>
  );
}