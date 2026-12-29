import { useEffect, useState } from 'react';

// Target launch: 14 January 2027, 5:00 AM IST
const LAUNCH_TARGET_MS = new Date('2027-01-14T05:00:00+05:30').getTime();

function getRemainingTime(targetMs) {
  const diffMs = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diffMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isLaunched: diffMs === 0,
    days,
    hours,
    minutes,
    seconds,
  };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

const DIAL_TICKS = Array.from({ length: 60 }, (_, index) => index);

/**
 * Live pre-launch countdown featuring an analog dial with a decrementing
 * seconds hand ("kaanta") alongside Days / Hours / Minutes / Seconds tiles.
 */
function LaunchCountdownClock({ targetMs = LAUNCH_TARGET_MS }) {
  const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(targetMs));

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeLeft(getRemainingTime(targetMs));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [targetMs]);

  if (timeLeft.isLaunched) {
    return (
      <div className="launch-clock-card launch-clock-live" role="status">
        <span className="launch-clock-eyebrow">14 Jan • 5:00 AM IST</span>
        <strong>Operations Started — Fresh Farm Milk Delivering Daily!</strong>
      </div>
    );
  }

  // Clockwise hand angles while the digital countdown ticks down (59 -> 0)
  const elapsedSeconds = (60 - timeLeft.seconds) % 60;
  const secondsAngle = elapsedSeconds * 6;
  const minutesAngle = ((60 - (timeLeft.minutes + timeLeft.seconds / 60)) % 60) * 6;
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference * (1 - timeLeft.seconds / 60);

  return (
    <div className="launch-clock-card" aria-label="Launch countdown timer">
      <div className="analog-dial-wrap">
        <svg
          viewBox="0 0 120 120"
          className="analog-dial-svg"
          role="img"
          aria-label={`${timeLeft.seconds} seconds remaining in current minute`}
        >
          {/* Outer dial background */}
          <circle cx="60" cy="60" r="56" className="dial-face" />

          {/* Remaining-seconds ring */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="dial-ring-track"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="dial-ring-progress"
            strokeDasharray={circumference}
            strokeDashoffset={progressOffset}
            transform="rotate(-90 60 60)"
          />

          {/* 60 tick marks */}
          {DIAL_TICKS.map((tick) => {
            const isMajor = tick % 5 === 0;
            return (
              <line
                key={tick}
                x1="60"
                y1={isMajor ? 10 : 12}
                x2="60"
                y2={isMajor ? 17 : 15}
                transform={`rotate(${tick * 6} 60 60)`}
                className={isMajor ? 'dial-tick-major' : 'dial-tick-minor'}
              />
            );
          })}

          {/* Subtle minute hand */}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="29"
            transform={`rotate(${minutesAngle} 60 60)`}
            className="dial-minute-hand"
          />

          {/* Decrementing seconds kaanta */}
          <g transform={`rotate(${secondsAngle} 60 60)`}>
            <line x1="60" y1="71" x2="60" y2="18" className="dial-seconds-kaanta" />
            <circle cx="60" cy="21" r="2.2" className="dial-seconds-tip" />
          </g>

          {/* Center cap */}
          <circle cx="60" cy="60" r="4" className="dial-center-pin" />
        </svg>
        <span className="analog-dial-label">{padTwo(timeLeft.seconds)}s</span>
      </div>

      <div className="launch-clock-details">
        <div className="launch-clock-eyebrow">
          Operations Begin • 14 Jan at 5:00 AM
        </div>

        <div className="countdown-grid">
          <div className="countdown-unit">
            <strong>{padTwo(timeLeft.days)}</strong>
            <span>Days</span>
          </div>
          <div className="countdown-unit">
            <strong>{padTwo(timeLeft.hours)}</strong>
            <span>Hours</span>
          </div>
          <div className="countdown-unit">
            <strong>{padTwo(timeLeft.minutes)}</strong>
            <span>Mins</span>
          </div>
          <div className="countdown-unit countdown-unit-seconds">
            <strong>{padTwo(timeLeft.seconds)}</strong>
            <span>Secs</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LaunchCountdownClock;
