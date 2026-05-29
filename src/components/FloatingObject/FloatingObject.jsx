import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faRobot,
  faMicrochip,
  faRocket,
  faBrain,
  faDiagramProject,
} from '@fortawesome/free-solid-svg-icons';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import './FloatingObject.scss';

const PALETTE = [
  { icon: faMicrochip, color: '#38b6ff' },
  { icon: faRobot, color: '#4ecdc4' },
  { icon: faRocket, color: '#a78bfa' },
  { icon: faBrain, color: '#fdcb6e' },
  { icon: faDiagramProject, color: '#38ef7d' },
];
const SPEEDS = ['slow', 'medium', 'fast'];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Shows at most ONE drifting icon at a time — and frequently none.
 * A single icon crosses the screen, then there's a random empty gap
 * (0 icons) before the next one appears, so the effect stays subtle.
 */
const FloatingObject = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [item, setItem] = useState(null);
  const timerRef = useRef(null);
  const idRef = useRef(0);

  const spawn = useCallback(() => {
    const chosen = pick(PALETTE);
    setItem({
      ...chosen,
      top: 14 + Math.random() * 64, // 14%–78% of viewport height
      speed: pick(SPEEDS),
      variant: Math.random() < 0.35 ? 'wave' : 'reverse',
      key: ++idRef.current,
    });
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    timerRef.current = setTimeout(spawn, 1500); // first icon after a short beat
    return () => clearTimeout(timerRef.current);
  }, [reducedMotion, spawn]);

  // When the current icon finishes crossing, clear it (0 icons) and,
  // after a random pause, maybe show the next one.
  const handleAnimationEnd = () => {
    setItem(null);
    const gap = 1200 + Math.random() * 6000; // 1.2s–7.2s of empty screen
    timerRef.current = setTimeout(spawn, gap);
  };

  if (reducedMotion || !item) return <div className="floating-objects" />;

  return (
    <div className="floating-objects">
      <FontAwesomeIcon
        key={item.key}
        icon={item.icon}
        onAnimationEnd={handleAnimationEnd}
        className={`float large ${item.speed} ${item.variant}`}
        style={{
          top: `${item.top}%`,
          color: item.color,
          animationIterationCount: 1,
        }}
      />
    </div>
  );
};

export default FloatingObject;
