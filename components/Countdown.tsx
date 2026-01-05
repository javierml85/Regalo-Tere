
import React, { useState, useEffect } from 'react';

interface CountdownProps {
  targetDate: string;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number, minutes: number, seconds: number}>({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    const timer = setInterval(calculateTime, 1000);
    calculateTime();
    return () => clearInterval(timer);
  }, [targetDate]);

  const Item = ({ val, label }: { val: number, label: string }) => (
    <div className="flex flex-col items-center mx-4">
      <span className="text-4xl md:text-6xl font-black mb-1 text-white">{val.toString().padStart(2, '0')}</span>
      <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-amber-500/80 font-bold">{label}</span>
    </div>
  );

  return (
    <div className="flex justify-center items-center py-12 glass rounded-3xl mt-12 mb-20 max-w-4xl mx-auto border-amber-500/20">
      <Item val={timeLeft.days} label="Días" />
      <div className="text-3xl font-light opacity-30">:</div>
      <Item val={timeLeft.hours} label="Horas" />
      <div className="text-3xl font-light opacity-30">:</div>
      <Item val={timeLeft.minutes} label="Minutos" />
      <div className="text-3xl font-light opacity-30">:</div>
      <Item val={timeLeft.seconds} label="Segundos" />
    </div>
  );
};

export default Countdown;
