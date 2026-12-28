/** Small decorations that sit just outside the book's edges, never on its pages. */

const Holly = () => (
  <svg viewBox="0 0 48 48">
    <path fill="#2f6a47" stroke="#d9b25f" strokeWidth=".8" d="M27 27C20 27 19 22 14 23c1-4-3-6-7-6 3-3 2-7-1-10 5 1 8-1 9-4 2 4 6 4 9 3-1 5 1 8 5 9-3 4-2 9-2 12z" />
    <path fill="#3b7d55" stroke="#d9b25f" strokeWidth=".8" d="M29 26c0-6 4-7 4-12 3 2 6 0 8-3 1 4 4 5 6 5-3 3-2 7 0 9-4 0-7 2-7 6-4-3-7-2-11-5z" />
    <g fill="#a8383b" stroke="#e8c9a0" strokeWidth=".5">
      <circle cx="28" cy="29" r="4.2" />
      <circle cx="35" cy="32" r="3.6" />
      <circle cx="29" cy="36" r="3.4" />
    </g>
  </svg>
);

const Stocking = () => (
  <svg viewBox="0 0 32 44">
    <path d="M17 0v7" stroke="#d9b25f" />
    <path fill="#9c3437" stroke="#d9b25f" strokeWidth=".8" d="M10 12h14v15c0 3-1 4-3 6l-6 6c-3 3-8 3-10 0s-1-6 1-8l4-5z" />
    <rect x="8" y="6" width="18" height="8" rx="3" fill="#f3ead6" />
    <path fill="#2f6a47" d="M3 36c2-3 5-3 7-1s2 5 0 6c-3 1-6-1-7-5z" />
  </svg>
);

const Reindeer = () => (
  <svg viewBox="0 0 48 40" fill="#c69c5d">
    <path d="M9 22c0-4 4-5 9-5h9l4-8c1-3 5-3 7-1l5 3c1 2-1 4-3 3l-4-1-2 10c0 2-1 3-2 4l2 13h-2l-4-12h-9l-3 12h-2l1-13c-3-1-5-2-6-6z" />
    <path fill="none" stroke="#c69c5d" strokeWidth="1.6" strokeLinecap="round" d="M34 8c-1-4-3-5-6-6m4 4 1-5m4 7c0-3 1-5 3-6" />
    <circle cx="44" cy="12" r="1.7" fill="#c0393d" />
  </svg>
);

const Bauble = () => (
  <svg viewBox="0 0 24 34">
    <path d="M12 0v11" stroke="#d9b25f" />
    <rect x="9" y="10" width="6" height="4" fill="#d9b25f" />
    <circle cx="12" cy="23" r="10" fill="#9c3437" stroke="#d9b25f" strokeWidth=".8" />
    <path d="M3 22c6 3 12 3 18 0" fill="none" stroke="#f0d999" />
  </svg>
);

const Star = () => (
  <svg viewBox="0 0 24 24" fill="#e2c178">
    <path d="m12 1 2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z" />
  </svg>
);

const Flake = () => (
  <svg viewBox="0 0 24 24" stroke="#e9f1f4" strokeWidth="1.3" strokeLinecap="round">
    <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5" />
  </svg>
);

/** `width` follows the visible book: one cover when shut, two pages when open. */
export function ChristmasTrim({ width }: { width: number }) {
  return (
    <div className="xmas-trim" style={{ width }} aria-hidden="true">
      <span className="trim holly-tl"><Holly /></span>
      <span className="trim holly-br"><Holly /></span>
      <span className="trim reindeer"><Reindeer /></span>
      <span className="trim stocking"><Stocking /></span>
      <span className="trim bauble"><Bauble /></span>
      <span className="trim star s1"><Star /></span>
      <span className="trim star s2"><Star /></span>
      <span className="trim flake f1"><Flake /></span>
      <span className="trim flake f2"><Flake /></span>
    </div>
  );
}
