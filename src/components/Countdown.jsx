import { useEffect, useState } from "react";

function Countdown() {
  const weddingDate = new Date("2026-08-23T11:00:00+08:00");

  function calculateTimeLeft() {
    const difference = weddingDate.getTime() - new Date().getTime();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        finished: true,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      finished: false,
    };
  }

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown-section" data-aos="fade-up">
      <p className="section-label">Counting Down To Our Special Day</p>

      <h2 className="countdown-title">23 August 2026</h2>

      {timeLeft.finished ? (
        <p className="special-day-message">Today is our special day!</p>
      ) : (
        <div className="countdown-grid">
          <div className="countdown-card">
            <span>{timeLeft.days}</span>
            <p>Days</p>
          </div>

          <div className="countdown-card">
            <span>{timeLeft.hours}</span>
            <p>Hours</p>
          </div>

          <div className="countdown-card">
            <span>{timeLeft.minutes}</span>
            <p>Minutes</p>
          </div>

          <div className="countdown-card">
            <span>{timeLeft.seconds}</span>
            <p>Seconds</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Countdown;