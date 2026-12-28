import { useEffect, useState, type RefObject } from 'react';

interface Props {
  target: RefObject<HTMLDivElement | null>;
  /** True once the letter has been fully written. */
  active: boolean;
  onReachEnd: () => void;
}

/** A thin gold thread showing how far the letter has been read. It reports the
 *  end only after writing is complete, and only if the bottom is actually in view. */
export function ReadingProgress({ target, active, onReachEnd }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const check = () => {
      const room = el.scrollHeight - el.clientHeight;
      setProgress(room <= 4 ? 1 : Math.min(1, el.scrollTop / room));
      if (active && room - el.scrollTop <= 6) onReachEnd();
    };
    check();
    el.addEventListener('scroll', check, { passive: true });
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', check);
      ro.disconnect();
    };
  }, [target, active, onReachEnd]);

  return (
    <div className="nys-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${active ? progress : 0})` }} />
    </div>
  );
}
