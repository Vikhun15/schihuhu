import { useEffect, useState } from 'react';
import './SlotNumber.css';

interface SlotNumberProps {
  min?: number;
  max?: number;
  loops?: number;
}

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export function SlotNumber({ min = 1, max = 10, loops = 3 }: SlotNumberProps) {
  const [target, setTarget] = useState(() => randomInt(min, max));
  const [spinId, setSpinId] = useState(0);
  const [spun, setSpun] = useState(false);

  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setSpun(true);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [spinId]);

  const reel: number[] = [];
  for (let l = 0; l < loops; l++) {
    for (let n = min; n <= max; n++) {
      reel.push(n);
    }
  }
  for (let n = min; n <= target; n++) {
    reel.push(n);
  }
  reel.push(target === max ? min : target + 1);

  const stopIndex = reel.length - 2;

  const handleRespin = () => {
    setSpun(false);
    setTarget(randomInt(min, max));
    setSpinId((id) => id + 1);
  };

  return (
    <span
      className="slot-window"
      onClick={handleRespin}
      title="Kattints az újrapörgetéshez"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleRespin();
        }
      }}
    >
      <span
        className={`slot-reel ${spun ? 'is-spinning' : ''}`}
        style={{
          transform: spun
            ? `translateY(calc(-${stopIndex} * var(--slot-h)))`
            : 'translateY(0)',
        }}
      >
        {reel.map((num, idx) => (
          <span className="slot-item" key={idx}>
            {num}
          </span>
        ))}
      </span>
    </span>
  );
}
