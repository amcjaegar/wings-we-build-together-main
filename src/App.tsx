import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { chapters } from './data/chapters';
import { paginate } from './lib/paginate';
import { useAudio } from './hooks/useAudio';
import { useLayout, useReducedMotion } from './hooks/useLayout';
import { BookViewer } from './components/BookViewer';
import { MusicPlayer } from './components/MusicPlayer';
import { NewYearSurprise } from './features/NewYearSurprise/NewYearSurprise';
import { Snowfall } from './components/christmas/Snowfall';
import { ParticleField } from './components/ParticleField';

type Stage = 'book' | 'reveal';

export default function App() {
  const layout = useLayout();
  const [reduced, toggleMotion] = useReducedMotion();
  const audio = useAudio();
  const [stage, setStage] = useState<Stage>('book');
  const [resetKey, setResetKey] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  // Once the midnight sky covers the screen, the Christmas animations are stopped.
  const [covered, setCovered] = useState(false);

  // Wait for the web fonts so pagination is measured with the real typefaces.
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const done = () => alive && setFontsReady(true);
    const timeout = window.setTimeout(done, 2500);
    const load = async () => {
      try {
        await Promise.all([
          document.fonts.load('400 16px "EB Garamond"'),
          document.fonts.load('italic 400 16px "EB Garamond"'),
          document.fonts.load('500 20px "Cormorant Garamond"'),
          document.fonts.load('italic 400 20px "Cormorant Garamond"'),
          document.fonts.load('500 16px "Cinzel"'),
        ]);
        await document.fonts.ready;
      } catch {
        /* offline: fall back to system serif */
      }
      done();
    };
    void load();
    return () => {
      alive = false;
      window.clearTimeout(timeout);
    };
  }, []);

  // Every page of the book is generated from the chapter data.
  const pages = useMemo(
    () => (fontsReady ? paginate(chapters, layout) : []),
    [fontsReady, layout],
  );

  const onClosed = useCallback(() => {
    audio.play('magicReveal');
    setStage('reveal');
  }, [audio]);

  const reopen = useCallback(() => {
    setStage('book');
    setCovered(false);
    setResetKey((k) => k + 1);
  }, []);

  return (
    <div className={`app christmas ${reduced ? 'reduced' : ''}`}>
      <div className="backdrop" aria-hidden="true">
        <div className="bg-vignette" />
        <div className="bg-stars" />
        <div className="bg-glow" />
      </div>
      {!covered && (
        <>
          <ParticleField variant="ambient" reduced={reduced} focusRef={frameRef} />
          <Snowfall reduced={reduced} />
        </>
      )}

      {pages.length > 0 ? (
        <div className={`stage-book ${stage === 'reveal' ? 'away' : ''}`}>
          <BookViewer
            pages={pages}
            layout={layout}
            reduced={reduced}
            audio={audio}
            resetKey={resetKey}
            frameRef={frameRef}
            onClosed={onClosed}
          />
        </div>
      ) : (
        <div className="stage-loading" aria-live="polite">
          <span className="loading-feather" />
        </div>
      )}

      {stage === 'reveal' && (
        <NewYearSurprise reducedMotion={reduced} onExit={reopen} onEntered={() => setCovered(true)} />
      )}

      <MusicPlayer
        musicOn={audio.musicOn}
        volume={audio.volume}
        started={audio.started}
        reduced={reduced}
        onToggleMusic={() => audio.setMusicOn(!audio.musicOn)}
        onVolume={audio.setVolume}
        onToggleMotion={toggleMotion}
      />
    </div>
  );
}
