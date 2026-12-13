import { useEffect, useRef, useState } from 'react';

/**
 * Plays background music in a continuous loop when the app opens.
 * Stays invisible unless the browser blocks unmuted autoplay, in which case
 * it starts on the first user interaction and shows a minimal fallback button.
 */
function BackgroundAudio({ src = '/song.mp3', volume = 0.5 }) {
  const audioRef = useRef(null);
  const [needsInteraction, setNeedsInteraction] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return undefined;
    }

    let isActive = true;
    audio.volume = volume;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    const tryPlay = async () => {
      try {
        await audio.play();
        if (isActive) {
          setNeedsInteraction(false);
        }
        removeUnlockListeners();
      } catch (err) {
        // Only show the unlock prompt when the browser blocks autoplay due to missing gesture.
        if (isActive && err?.name === 'NotAllowedError' && !audio.error) {
          setNeedsInteraction(true);
        }
      }
    };

    function handleFirstInteraction() {
      tryPlay();
    }

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction);
    tryPlay();

    return () => {
      isActive = false;
      removeUnlockListeners();
      audio.pause();
    };
  }, [src, volume]);

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="metadata"
        playsInline
        onPlay={() => setNeedsInteraction(false)}
        onError={() => setNeedsInteraction(false)}
      />

      {needsInteraction && (
        <button
          type="button"
          onClick={() => audioRef.current?.play().then(() => setNeedsInteraction(false)).catch(() => {})}
          style={{
            position: 'fixed',
            right: '16px',
            bottom: '16px',
            zIndex: 1000,
            padding: '10px 14px',
            borderRadius: '999px',
            border: '1px solid #d4af37',
            background: '#1b5e20',
            color: '#fff',
            fontSize: '13px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
          }}
        >
          Tap to play music
        </button>
      )}
    </>
  );
}

export default BackgroundAudio;
