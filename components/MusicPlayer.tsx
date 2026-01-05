
import React, { useState, useEffect, useRef } from 'react';

interface MusicPlayerProps {
  autoPlayTriggered: boolean;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlayTriggered }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // ID de YouTube para Siloé - Campo Grande
  const youtubeId = "SshsP8H005Y";

  useEffect(() => {
    if (autoPlayTriggered) {
      setIsPlaying(true);
    }
  }, [autoPlayTriggered]);

  if (!autoPlayTriggered) return null;

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <div className={`glass p-4 rounded-full flex items-center gap-4 transition-all duration-500 hover:bg-white/10 ${isPlaying ? 'pr-8' : 'pr-4'}`}>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-black hover:scale-110 active:scale-95 transition-all shadow-lg shadow-amber-500/20"
          aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
        >
          {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 ml-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
            </svg>
          )}
        </button>
        {isPlaying && (
          <div className="flex flex-col animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 animate-pulse">Sonando</span>
              <div className="flex gap-0.5 items-end h-3">
                <div className="w-0.5 bg-amber-500 animate-[music-bar_0.8s_ease-in-out_infinite]"></div>
                <div className="w-0.5 bg-amber-500 animate-[music-bar_1.2s_ease-in-out_infinite]"></div>
                <div className="w-0.5 bg-amber-500 animate-[music-bar_1s_ease-in-out_infinite]"></div>
              </div>
            </div>
            <span className="text-sm font-bold text-white whitespace-nowrap">Campo Grande - Siloé</span>
          </div>
        )}
      </div>

      <div className="absolute opacity-0 pointer-events-none overflow-hidden w-1 h-1">
        {isPlaying && (
          <iframe 
            ref={iframeRef}
            width="64" 
            height="64" 
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=0&loop=1&playlist=${youtubeId}&enablejsapi=1&controls=0&modestbranding=1&origin=${window.location.origin}`} 
            title="Siloé - Campo Grande" 
            allow="autoplay; encrypted-media"
          />
        )}
      </div>

      <style>{`
        @keyframes music-bar {
          0%, 100% { height: 4px; }
          50% { height: 12px; }
        }
      `}</style>
    </div>
  );
};

export default MusicPlayer;
