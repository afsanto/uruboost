import { useEffect, useState } from "react";

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          // Reset para 24 horas quando chegar a zero
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-xl px-6 py-4 min-w-[80px] shadow-2xl shadow-primary/50">
        <div className="text-4xl md:text-5xl font-bold tabular-nums">
          {String(value).padStart(2, "0")}
        </div>
      </div>
      <div className="text-sm text-muted-foreground mt-2 font-semibold uppercase tracking-wider">
        {label}
      </div>
    </div>
  );

  return (
    <div className="flex gap-4 justify-center items-center">
      <TimeBlock value={timeLeft.hours} label="Horas" />
      <div className="text-4xl text-primary font-bold animate-pulse">:</div>
      <TimeBlock value={timeLeft.minutes} label="Minutos" />
      <div className="text-4xl text-primary font-bold animate-pulse">:</div>
      <TimeBlock value={timeLeft.seconds} label="Segundos" />
    </div>
  );
}
