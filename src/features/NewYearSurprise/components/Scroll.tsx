import { useCallback, useEffect, useRef, useState } from 'react';
import { surpriseConfig as config } from '../config/surpriseConfig';
import { HandwritingAnimation } from './HandwritingAnimation';
import { ReadingProgress } from './ReadingProgress';
import './Scroll.css';

type Phase = 'closed' | 'seal' | 'ribbon' | 'unroll' | 'open';

/** The sealed parchment, its opening sequence, the letter and the NEXT button. */
export function Scroll({ reduced, onNext }: { reduced: boolean; onNext: () => void }) {
  const [phase, setPhase] = useState<Phase>('closed');
  const [written, setWritten] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  /** The page follows the pen until the reader takes over. */
  const follow = useRef(true);

  useEffect(() => {
    const s = config.scroll;
    const next: Partial<Record<Phase, [Phase, number]>> = {
      seal: ['ribbon', reduced ? 150 : s.sealMs],
      ribbon: ['unroll', reduced ? 150 : s.ribbonMs],
      unroll: ['open', reduced ? 250 : s.unrollMs],
    };
    const step = next[phase];
    if (!step) return;
    const t = window.setTimeout(() => setPhase(step[0]), step[1]);
    return () => window.clearTimeout(t);
  }, [phase, reduced]);

  const followPen = useCallback((el: HTMLElement) => {
    const body = bodyRef.current;
    if (!body || !follow.current) return;
    const over = el.getBoundingClientRect().bottom - body.getBoundingClientRect().bottom + 40;
    if (over > 0) body.scrollTop += over;
  }, []);

  const takeOver = () => {
    follow.current = false;
  };
  const finished = useCallback(() => setWritten(true), []);
  const reachedEnd = useCallback(() => setAtEnd(true), []);
  const showNext = written && atEnd;
  const unrolled = phase === 'unroll' || phase === 'open';

  return (
    <div className={`nys-scroll nys-phase-${phase}`}>
      {!unrolled ? (
        <div className="nys-closed">
          <div className="nys-glow" aria-hidden="true" />
          <div className="nys-tube" aria-hidden="true">
            <span className="nys-cap nys-cap-l" />
            <span className="nys-cap nys-cap-r" />
            <span className="nys-ribbon">
              <span className="nys-tail nys-tail-l" />
              <span className="nys-tail nys-tail-r" />
            </span>
            <span className="nys-seal">
              <span className="nys-half nys-half-l">✦</span>
              <span className="nys-half nys-half-r">✦</span>
            </span>
          </div>
          <button type="button" className="nys-btn nys-open" onClick={() => setPhase('seal')} disabled={phase !== 'closed'}>
            {config.labels.open}
          </button>
        </div>
      ) : (
        <div className="nys-unrolled">
          <div className="nys-rod" aria-hidden="true" />
          <div className="nys-paper">
            <div className="nys-paper-inner">
              <div
                className="nys-body"
                ref={bodyRef}
                tabIndex={0}
                aria-label="Your letter"
                onWheel={takeOver}
                onTouchStart={takeOver}
                onPointerDown={takeOver}
                onKeyDown={takeOver}
              >
                {phase === 'open' && (
                  <HandwritingAnimation
                    title={config.message.title}
                    lines={config.message.lines}
                    reduced={reduced}
                    onAdvance={followPen}
                    onComplete={finished}
                  />
                )}
              </div>
              <ReadingProgress target={bodyRef} active={written} onReachEnd={reachedEnd} />
              <button
                type="button"
                className={`nys-btn nys-next ${showNext ? 'nys-show' : ''}`}
                onClick={onNext}
                disabled={!showNext}
              >
                {config.labels.next}
              </button>
            </div>
          </div>
          <div className="nys-rod" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
