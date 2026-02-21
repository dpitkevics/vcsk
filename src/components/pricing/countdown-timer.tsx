'use client';

import { useState, useEffect } from 'react';

function getNextSundayMidnight(): Date {
  const now = new Date();
  const daysUntilSunday = (7 - now.getDay()) % 7 || 7;
  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + daysUntilSunday);
  nextSunday.setHours(23, 59, 59, 999);
  return nextSunday;
}

function getStoredTargetDate(): Date {
  if (typeof window === 'undefined') {
    return getNextSundayMidnight();
  }
  
  const stored = localStorage.getItem('countdown-target');
  if (stored) {
    const storedDate = new Date(stored);
    if (storedDate > new Date()) {
      return storedDate;
    }
  }
  
  const newTarget = getNextSundayMidnight();
  localStorage.setItem('countdown-target', newTarget.toISOString());
  return newTarget;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetDate: Date): TimeLeft {
  const difference = targetDate.getTime() - new Date().getTime();
  
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function CountdownTimer() {
  const [targetDate, setTargetDate] = useState<Date | null>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = getStoredTargetDate();
    setTargetDate(target);
    setTimeLeft(calculateTimeLeft(target));
  }, []);

  useEffect(() => {
    if (!targetDate) return;

    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft(targetDate);
      setTimeLeft(newTimeLeft);
      
      if (newTimeLeft.days === 0 && newTimeLeft.hours === 0 && 
          newTimeLeft.minutes === 0 && newTimeLeft.seconds === 0) {
        const newTarget = getNextSundayMidnight();
        localStorage.setItem('countdown-target', newTarget.toISOString());
        setTargetDate(newTarget);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!mounted) {
    return (
      <div className="flex gap-4 justify-center">
        {['Hours', 'Minutes', 'Seconds'].map((label) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-xl bg-surface border border-white/10 shadow-sm">
              <p className="text-2xl md:text-3xl font-bold leading-tight tracking-[-0.015em] text-white">--</p>
            </div>
            <p className="text-xs font-medium uppercase tracking-wider text-gray-400">{label}</p>
          </div>
        ))}
      </div>
    );
  }

  const showDays = timeLeft.days > 0;

  return (
    <div className="flex gap-3 md:gap-4 justify-center">
      {showDays && (
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-xl bg-surface border border-white/10 shadow-sm">
            <p className="text-2xl md:text-3xl font-bold leading-tight tracking-[-0.015em] text-white">
              {String(timeLeft.days).padStart(2, '0')}
            </p>
          </div>
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Days</p>
        </div>
      )}
      <div className="flex flex-col items-center gap-2">
        <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-xl bg-surface border border-white/10 shadow-sm">
          <p className="text-2xl md:text-3xl font-bold leading-tight tracking-[-0.015em] text-white">
            {String(timeLeft.hours).padStart(2, '0')}
          </p>
        </div>
        <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Hours</p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-xl bg-surface border border-white/10 shadow-sm">
          <p className="text-2xl md:text-3xl font-bold leading-tight tracking-[-0.015em] text-white">
            {String(timeLeft.minutes).padStart(2, '0')}
          </p>
        </div>
        <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Minutes</p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-xl bg-surface border border-white/10 shadow-sm">
          <p className="text-2xl md:text-3xl font-bold leading-tight tracking-[-0.015em] text-primary">
            {String(timeLeft.seconds).padStart(2, '0')}
          </p>
        </div>
        <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Seconds</p>
      </div>
    </div>
  );
}
