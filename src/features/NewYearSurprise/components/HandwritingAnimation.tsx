import { useEffect, useRef, useState } from 'react';
import { surpriseConfig } from '../config/surpriseConfig';

interface Props {
  title: string;
  lines: string[];
  reduced: boolean;
  /** Called with each newly inked character, so the page can follow the pen. */
  onAdvance: (el: HTMLElement) => void;
  onComplete: () => void;
}

const graphemes = (s: string): string[] =>
  'Segmenter' in Intl
    ? Array.from(new (Intl as any).Segmenter().segment(s), (x: any) => x.segment)
    : Array.from(s);

/** Words stay unbroken; spaces and line breaks are kept exactly as written. */
function Inked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((part, i) =>
        /^\s*$/.test(part) ? (
          part
        ) : (
          <span className="nys-word" key={i}>
            {graphemes(part).map((ch, j) => (
              <span className="nys-ch" key={j}>
                {ch}
              </span>
            ))}
          </span>
        ),
      )}
    </>
  );
}

/** Writes the letter one character at a time. The full text is laid out from the
 *  start (invisible), so nothing jumps while it is being written. */
export function HandwritingAnimation({ title, lines, reduced, onAdvance, onComplete }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const done = () => alive && setFontReady(true);
    const t = window.setTimeout(done, 1500);
    document.fonts?.load(`500 24px ${surpriseConfig.handwriting.fontFamily}`).then(done, done);
    return () => {
      alive = false;
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!fontReady || !ref.current) return;
    const { charMs, punctuationPauseMs, paragraphPauseMs } = surpriseConfig.handwriting;
    const chars = Array.from(ref.current.querySelectorAll<HTMLElement>('.nys-ch'));
    chars.forEach((c) => c.classList.remove('nys-inked'));
    let i = 0;
    let timer = 0;
    const write = () => {
      const el = chars[i];
      if (!el) return onComplete();
      el.classList.add('nys-inked');
      onAdvance(el);
      i += 1;
      // Reduced motion still writes gradually, only faster.
      let wait = reduced ? 22 : charMs * (0.7 + Math.random() * 0.6);
      if (!reduced) {
        if (/[.,!?;:]/.test(el.textContent ?? '')) wait += punctuationPauseMs;
        if (el.closest('p, h2') !== chars[i]?.closest('p, h2')) wait += paragraphPauseMs;
      }
      timer = window.setTimeout(write, wait);
    };
    timer = window.setTimeout(write, 400);
    return () => window.clearTimeout(timer);
  }, [fontReady, reduced, onAdvance, onComplete]);

  return (
    <div className="nys-letter">
      {/* whole text for screen readers */}
      <div className="nys-sr">
        <p>{title}</p>
        {lines.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>
      <div ref={ref} aria-hidden="true">
        <h2 className="nys-title">
          <Inked text={title} />
        </h2>
        {lines.map((l, i) => (
          <p className="nys-line" key={i}>
            <Inked text={l} />
          </p>
        ))}
      </div>
    </div>
  );
}
