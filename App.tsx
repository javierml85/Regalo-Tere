
import React, { useState, useEffect, useCallback } from 'react';
import { CONCERT_INFO, HOTEL_INFO } from './constants';
import { generateBirthdayMessage } from './services/geminiService';
import MusicPlayer from './components/MusicPlayer';
import Countdown from './components/Countdown';

const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [aiMessage, setAiMessage] = useState<{ message: string; lyricQuote: string } | null>(null);
  const [loading, setLoading] = useState(true);

  // Imágenes robustas y estéticas
  const groupImageUrl = "https://www.jmlwebs.com/unnamed.jpg";
  const concertCrowdUrl = "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=2070&auto=format&fit=crop";
  const hotelImageUrl = "https://www.jmlwebs.com/462254054.jpg";

  useEffect(() => {
    const loadContent = async () => {
      const msg = await generateBirthdayMessage(CONCERT_INFO.recipient);
      setAiMessage(msg);
      setLoading(false);
    };
    loadContent();
  }, []);

  const handleStart = useCallback(() => {
    setHasStarted(true);
  }, []);

  if (!hasStarted) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] flex flex-col items-center justify-center z-[100] px-6 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/20 blur-[120px] rounded-full"></div>
        </div>

        <div className="relative z-10">
          <h1 className="text-amber-500 font-serif italic text-5xl md:text-7xl mb-6 animate-pulse">
            Tere...
          </h1>
          <p className="text-white/40 mb-12 max-w-sm mx-auto tracking-[0.2em] text-xs uppercase leading-loose font-bold">
            GRACIAS POR SER PARTE DE MI VIDA. <br/>MÁLAGA NOS ESPERA.
          </p>
          <button 
            onClick={handleStart}
            className="group relative px-14 py-6 bg-white text-black font-black uppercase tracking-[0.5em] overflow-hidden rounded-full hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/10"
          >
            <span className="relative z-10">Ver Regalo</span>
            <div className="absolute inset-0 bg-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </button>
          <p className="mt-8 text-[10px] text-white/20 uppercase tracking-widest animate-fade-in italic">
            (Prepárate para "Campo Grande")
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] selection:bg-amber-500 selection:text-black pb-24">
      {/* Hero Section Con Fondo de Concierto */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={concertCrowdUrl} 
            alt="Concierto" 
            className="w-full h-full object-cover filter grayscale brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a] opacity-80"></div>
          <div className="absolute inset-0 bg-amber-500/5 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl px-8 md:px-20 text-center md:text-left">
          <div className="max-w-4xl">
            <span className="text-amber-500 font-bold tracking-[0.6em] uppercase text-xs md:text-sm mb-6 block">
              MÁLAGA • MARZO 2026
            </span>
            <h1 className="text-8xl md:text-[16rem] font-black leading-none mb-4 tracking-tighter text-white drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)]">
              TERE
            </h1>
            <div className="h-2 w-48 bg-amber-500 mb-10 mx-auto md:mx-0"></div>
            <p className="text-2xl md:text-5xl font-serif italic text-white/95 max-w-2xl leading-tight">
              Te quiero. <br/>
              <span className="text-amber-500">Gracias</span> por estar en cada nota.
            </p>
          </div>
        </div>
      </section>

      {/* Message Section */}
      <section className="px-6 py-24 max-w-4xl mx-auto">
        <div className="glass p-12 md:p-20 rounded-[3rem] border-white/5 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-black mb-10 text-amber-500 uppercase tracking-[0.3em]">NUESTRO RUIDO</h2>
            {loading ? (
              <div className="flex space-x-3 items-center">
                <div className="h-3 w-3 bg-amber-500 rounded-full animate-bounce"></div>
                <div className="h-3 w-3 bg-amber-500 rounded-full animate-bounce delay-150"></div>
                <div className="h-3 w-3 bg-amber-500 rounded-full animate-bounce delay-300"></div>
              </div>
            ) : (
              <>
                <p className="text-xl md:text-3xl leading-relaxed text-white/90 mb-14 font-medium italic">
                  {aiMessage?.message}
                </p>
                <div className="border-l-[6px] border-amber-500 pl-8">
                  <span className="block italic text-amber-500 text-xl md:text-2xl font-serif">
                    "{aiMessage?.lyricQuote}"
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Concert Info Section */}
      <section className="px-6 py-24 bg-white text-black">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1">
            <span className="inline-block px-5 py-2 bg-black text-white text-[10px] uppercase tracking-[0.4em] font-black mb-8 shadow-xl shadow-black/10">
              EL ESCENARIO
            </span>
            <h2 className="text-7xl md:text-9xl font-black mb-10 leading-none tracking-tighter uppercase">
              SILOÉ <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-neutral-500 uppercase">Málaga</span>
            </h2>
            <div className="space-y-8 text-xl">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-full border-2 border-black flex items-center justify-center shrink-0 group-hover:bg-black group-hover:text-white transition-all">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                </div>
                <div>
                  <p className="font-black text-2xl uppercase tracking-tight">20 Marzo, 2026</p>
                  <p className="text-base opacity-50 font-medium">Viernes • Paris 15</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative group overflow-hidden rounded-3xl">
              <img 
                src={groupImageUrl} 
                alt="Siloé" 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Section */}
      <section className="px-6 py-32 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full"></div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
           <div className="relative">
             <div className="absolute inset-0 border border-amber-500/20 translate-x-4 translate-y-4 rounded-3xl"></div>
             <img 
               src={hotelImageUrl} 
               alt="Suite Home Lagunillas" 
               className="rounded-3xl relative z-10 shadow-2xl w-full h-[500px] object-cover"
             />
           </div>
           <div>
              <span className="text-amber-500 font-bold tracking-[0.4em] uppercase text-xs mb-6 block">NUESTRO REFUGIO</span>
              <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
                {HOTEL_INFO.name}
              </h2>
              <p className="text-xl text-white/70 leading-relaxed mb-10 font-light italic">
                {HOTEL_INFO.description}
              </p>
              <a 
                href={HOTEL_INFO.url} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-4 px-10 py-5 bg-amber-500 text-black font-black uppercase tracking-widest hover:bg-white transition-all active:scale-95 rounded-full shadow-xl shadow-amber-500/10"
              >
                Ver Reserva en Booking
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6L21 13.5m0 0L13.5 21m7.5-7.5H3" /></svg>
              </a>
           </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="px-6">
        <div className="max-w-6xl mx-auto text-center pt-32 pb-16">
          <h3 className="text-xs uppercase tracking-[0.6em] text-amber-500 font-black mb-6">MÁLAGA NOS ESPERA</h3>
          <p className="text-3xl md:text-5xl font-light mb-16 text-white/90">Va a ser épico vivirlo <span className="font-serif italic text-amber-500">contigo</span>, Tere.</p>
          <Countdown targetDate={CONCERT_INFO.date} />
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="py-24 border-t border-white/5 text-center px-6">
        <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase font-medium">CON AMOR • TERE 2026</p>
      </footer>

      <MusicPlayer autoPlayTriggered={hasStarted} />
    </div>
  );
};

export default App;
