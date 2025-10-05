import { useState } from 'react';
import { Button } from './ui/button';

export function MusicControl() {
  const [isPlaying, setIsPlaying] = useState(false);

  // Music toggle
  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
    // В реальном приложении здесь бы был код для воспроизведения музыки
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={toggleMusic}
        size="lg"
        className={`
          rounded-full w-16 h-16 shadow-xl transition-all duration-300 backdrop-blur-sm
          ${isPlaying 
            ? 'bg-blue-500/80 hover:bg-blue-600/80 border-2 border-white/20' 
            : 'bg-white/60 hover:bg-white/80 text-blue-600 border-2 border-blue-200/50'
          }
        `}
      >
        {isPlaying ? (
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 01-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 002 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
        )}
      </Button>
    </div>
  );
}