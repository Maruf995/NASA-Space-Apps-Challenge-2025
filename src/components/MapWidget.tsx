import { Card } from './Card';

export function MapWidget() {
  return (
    <Card className="h-80 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/20"></div>
      
      {/* Mock map interface */}
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3>Траектория полёта</h3>
          <div className="flex gap-2">
            <button className="p-2 rounded bg-muted hover:bg-muted/80 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
            <button className="p-2 rounded bg-muted hover:bg-muted/80 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Map visualization */}
        <div className="flex-1 relative border border-border rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-blue-700/30"></div>
          
          {/* Launch point */}
          <div className="absolute bottom-8 left-8 w-3 h-3 bg-green-500 rounded-full shadow-lg animate-pulse"></div>
          
          {/* Flight path */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200">
            <path
              d="M 30 180 Q 80 120 120 80 Q 160 40 200 60 Q 240 80 270 120"
              stroke="var(--cansat-orange)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
          </svg>
          
          {/* Landing zone */}
          <div className="absolute top-12 right-12 w-6 h-6 border-2 border-primary rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
          </div>
          
          {/* Coordinates display */}
          <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded text-sm font-mono">
            55.7558° N, 37.6176° E
          </div>
        </div>
        
        {/* Stats */}
        <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">Высота макс.</div>
            <div className="font-medium">1,247 м</div>
          </div>
          <div>
            <div className="text-muted-foreground">Дистанция</div>
            <div className="font-medium">2.3 км</div>
          </div>
          <div>
            <div className="text-muted-foreground">Время полёта</div>
            <div className="font-medium">127 сек</div>
          </div>
        </div>
      </div>
    </Card>
  );
}