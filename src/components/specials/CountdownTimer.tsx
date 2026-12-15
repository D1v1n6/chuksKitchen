import { useEffect, useState } from "react";

type CountdownTimerProps = {
  endsAt: string;
};

function CountdownTimer({ endsAt }: CountdownTimerProps) {
  const calculateTimeLeft = () => {
    const difference = new Date(endsAt).getTime() - Date.now();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [endsAt]);

  const isExpired =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  if (isExpired) {
    return (
      <p className="text-sm font-semibold text-red-600">
        Offer ended
      </p>
    );
  }

  const timeUnits = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Sec" },
  ];

  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-red-100 bg-red-50 px-4 py-3">
      {timeUnits.map((unit) => (
        <div
          key={unit.label}
          className="flex-1 text-center"
        >
          <p className="text-xl font-black leading-none text-red-600 sm:text-2xl">
            {String(unit.value).padStart(2, "0")}
          </p>

          <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-red-600/60 sm:text-[10px]">
            {unit.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default CountdownTimer;