import { TechnicalPanel } from './TechnicalPanel';

export function Model3DViewer() {
  return (
    <TechnicalPanel title="3D MODEL VIEWER" className="h-full">
      <div className="space-y-4">
        {/* 3D Model Embed */}
        <div className="relative">
          <div className="bg-slate-900/80 rounded border border-slate-700 overflow-hidden">
            <div className="sketchfab-embed-wrapper">
              <iframe 
                title="Astoria CanSat" 
                frameBorder="0" 
                allowFullScreen 
                mozallowfullscreen="true" 
                webkitallowfullscreen="true" 
                allow="autoplay; fullscreen; xr-spatial-tracking" 
                xr-spatial-tracking="true"
                execution-while-out-of-viewport="true"
                execution-while-not-rendered="true"
                web-share="true"
                src="https://sketchfab.com/models/b4be28ccb27b4411ab45ed806b5cab1d/embed"
                className="w-full h-96 rounded"
              />
            </div>
          </div>
          
          {/* Technical overlay info */}
          <div className="absolute top-3 left-3 bg-slate-900/90 rounded p-2 border border-slate-700">
            <div className="text-xs font-mono text-mission-cyan">INTERACTIVE 3D MODEL</div>
            <div className="text-xs text-slate-400">Click and drag to rotate</div>
          </div>
          
          <div className="absolute top-3 right-3 bg-slate-900/90 rounded p-2 border border-slate-700">
            <div className="text-xs font-mono text-mission-green">STATUS: LOADED</div>
            <div className="text-xs text-slate-400">WebGL: Active</div>
          </div>
        </div>

        {/* Model Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
            <div className="text-xs font-mono text-mission-cyan mb-2">MODEL SPECIFICATIONS</div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Vertices:</span>
                <span className="text-mission-cyan font-mono">8,453</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Faces:</span>
                <span className="text-mission-cyan font-mono">16,234</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Textures:</span>
                <span className="text-mission-green font-mono">4K PBR</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">File Size:</span>
                <span className="text-mission-orange font-mono">2.8 MB</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
            <div className="text-xs font-mono text-mission-orange mb-2">VIEWER CONTROLS</div>
            <div className="space-y-1 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-mission-cyan rounded-full"></div>
                <span>Left Mouse: Rotate model</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-mission-green rounded-full"></div>
                <span>Scroll: Zoom in/out</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-mission-orange rounded-full"></div>
                <span>Right Mouse: Pan view</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-mission-purple rounded-full"></div>
                <span>Double Click: Reset view</span>
              </div>
            </div>
          </div>
        </div>

        {/* Model Details */}
        <div className="bg-mission-cyan/10 border border-mission-cyan/30 p-3 rounded">
          <div className="text-xs font-mono text-mission-cyan mb-2">ASTORIA CANSAT MODEL</div>
          <div className="text-sm text-slate-300 mb-2">
            High-fidelity 3D model of the Astoria CanSat showing detailed internal components and assembly structure.
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded font-mono">CAD Designed</span>
            <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded font-mono">Flight Ready</span>
            <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded font-mono">Educational</span>
          </div>
        </div>

        {/* Attribution in technical style */}
        <div className="text-xs text-slate-500 border-t border-slate-700 pt-2">
          <span className="font-mono">MODEL SOURCE:</span>
          <a 
            href="https://sketchfab.com/3d-models/astoria-cansat-b4be28ccb27b4411ab45ed806b5cab1d" 
            target="_blank" 
            rel="nofollow" 
            className="text-mission-cyan hover:text-mission-cyan/80 ml-1 font-mono"
          >
            Astoria CanSat
          </a>
          <span className="mx-1">by</span>
          <a 
            href="https://sketchfab.com/astoria_cansat" 
            target="_blank" 
            rel="nofollow" 
            className="text-mission-cyan hover:text-mission-cyan/80 font-mono"
          >
            astoria_cansat
          </a>
          <span className="mx-1">on</span>
          <a 
            href="https://sketchfab.com" 
            target="_blank" 
            rel="nofollow" 
            className="text-mission-cyan hover:text-mission-cyan/80 font-mono"
          >
            Sketchfab
          </a>
        </div>
      </div>
    </TechnicalPanel>
  );
}