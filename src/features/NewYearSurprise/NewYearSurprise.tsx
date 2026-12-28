import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { surpriseConfig as config } from './config/surpriseConfig';
import { Scroll } from './components/Scroll';
import { Fireworks } from './components/Fireworks';
import './NewYearSurprise.css';

interface Props {
  reducedMotion: boolean;
  /** The reader asked to go back to the book. */
  onExit: () => void;
  /** The midnight sky now fully covers whatever is behind it. */
  onEntered?: () => void;
}

/** Fixed but irregular positions for the sparkling lights. */
const scatter = (i: number, seed: number) => Math.abs(Math.sin((i + 1) * seed) * 43758.5453 % 1) * 100;

/** The whole New Year experience: sealed scroll → letter → fireworks. */
export function NewYearSurprise({ reducedMotion, onExit, onEntered }: Props) {
  const reduced = reducedMotion && config.animation.respectReducedMotion;
  const [stage, setStage] = useState<'scroll' | 'fireworks'>('scroll');
  const [showReopen, setShowReopen] = useState(false);
  const enteredRef = useRef(onEntered);
  enteredRef.current = onEntered;
  const fadeMs = reduced ? 500 : config.transition.fadeInMs;

  useEffect(() => {
    const t = window.setTimeout(() => enteredRef.current?.(), fadeMs + 100);
    return () => window.clearTimeout(t);
  }, [fadeMs]);

  useEffect(() => {
    const url = config.handwriting.fontUrl;
    if (!url || document.querySelector(`link[href="${url}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    if (stage !== 'fireworks') return;
    const t = window.setTimeout(() => setShowReopen(true), reduced ? 800 : config.fireworks.reopenAfterMs);
    return () => window.clearTimeout(t);
  }, [stage, reduced]);

  const s = config.scroll;
  const style = {
    '--nys-fade': `${fadeMs}ms`,
    '--nys-parchment': s.parchment,
    '--nys-parchment-shade': s.parchmentShade,
    '--nys-ink': s.ink,
    '--nys-ribbon': s.ribbon,
    '--nys-wax': s.wax,
    '--nys-gold': s.gold,
    '--nys-seal-ms': `${reduced ? 150 : s.sealMs}ms`,
    '--nys-ribbon-ms': `${reduced ? 150 : s.ribbonMs}ms`,
    '--nys-unroll-ms': `${reduced ? 250 : s.unrollMs}ms`,
    '--nys-font': config.handwriting.fontFamily,
  } as CSSProperties;

  return (
    <div className={`nys ${reduced ? 'nys-reduced' : ''}`} style={style} role="dialog" aria-label="Your New Year surprise">
      <div className="nys-sky" aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => (
          <i
            key={i}
            className={i % 4 === 0 ? 'nys-mote' : 'nys-light'}
            style={{ left: `${scatter(i, 12.9898)}%`, top: `${scatter(i, 78.233)}%`, animationDelay: `${-(i % 9) * 0.8}s` }}
          />
        ))}
      </div>

      {stage === 'scroll' ? (
        <Scroll reduced={reduced} onNext={() => setStage('fireworks')} />
      ) : (
        <div className="nys-finale">
          <Fireworks reduced={reduced} />
          {config.fireworks.heading && <h1 className="nys-heading">{config.fireworks.heading}</h1>}
          <button
            type="button"
            className={`nys-btn nys-reopen ${showReopen ? 'nys-show' : ''}`}
            onClick={onExit}
            disabled={!showReopen}
          >
            {config.labels.reopen}
          </button>
        </div>
      )}
    </div>
  );
}
