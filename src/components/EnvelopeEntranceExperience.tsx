import React, { useEffect, useRef, useState } from 'react';
import poster4x3 from '../assets/images/unwrap_f1_1797500918148.jpg';

interface EnvelopeEntranceExperienceProps {
  isOpen: boolean;
  onComplete: () => void;
}

export const EnvelopeEntranceExperience: React.FC<EnvelopeEntranceExperienceProps> = ({
  isOpen,
  onComplete,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPausedFallback, setIsPausedFallback] = useState(false);
  const [isEntering, setIsEntering] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [isPortrait, setIsPortrait] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false,
  );

  const clearTimers = () => {
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
  };

  // Match portrait vs landscape viewport proportions dynamically so the animation covers 100% of any screen cleanly
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateOrientation = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);
    };
    updateOrientation();
    window.addEventListener('resize', updateOrientation);
    return () => window.removeEventListener('resize', updateOrientation);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      clearTimers();
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setIsDone(true);
      onComplete();
      return;
    }

    setIsDone(false);
    setIsEntering(false);
    setCurrentTime(0);
    setIsPausedFallback(false);

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.muted = true;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPausedFallback(true);
        });
      }
    }

    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Preserve seamless playback position if viewport orientation switches between portrait & landscape
  useEffect(() => {
    if (!isOpen || isDone) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const resumeTime = currentTime;
    const handleLoaded = () => {
      if (resumeTime > 0 && resumeTime < (videoEl.duration || 4.2)) {
        videoEl.currentTime = resumeTime;
      }
      videoEl.muted = true;
      videoEl.play().catch(() => {
        setIsPausedFallback(true);
      });
    };
    videoEl.addEventListener('loadedmetadata', handleLoaded, { once: true });
    return () => videoEl.removeEventListener('loadedmetadata', handleLoaded);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPortrait]);

  // Lock background scroll cleanly while entrance covers the viewport
  useEffect(() => {
    if (!isOpen || isDone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, isDone]);

  if (!isOpen || isDone) return null;

  const beginWebsiteReveal = (delayMs = 500) => {
    if (isEntering) return;
    clearTimers();
    finishTimerRef.current = window.setTimeout(() => {
      setIsEntering(true);
      finishTimerRef.current = window.setTimeout(() => {
        setIsDone(true);
        onComplete();
      }, 900);
    }, delayMs);
  };

  const handleSkipToSite = () => {
    clearTimers();
    setIsEntering(true);
    finishTimerRef.current = window.setTimeout(() => {
      setIsDone(true);
      onComplete();
    }, 550);
  };

  const handleTapFilm = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl
        .play()
        .then(() => setIsPausedFallback(false))
        .catch(() => handleSkipToSite());
    }
  };

  const showCardCalligraphy = currentTime >= 3.1;
  const videoSrc = isPortrait
    ? '/assets/unwrap-card-hand-9x16.mp4'
    : '/assets/unwrap-card-hand.mp4';
  const posterSrc = isPortrait ? '/assets/unwrap-poster-9x16.jpg' : poster4x3;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kora and Katha 1980s Keepsake Unwrapping Entrance"
      className={`fixed inset-0 z-[80] w-screen h-[100dvh] overflow-hidden select-none bg-[#DFCEB4] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isEntering ? 'opacity-0 scale-[1.06] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Warm 1980s ambient vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_50%,transparent_48%,rgba(57,39,31,0.28)_100%)]"
      />

      {/* Minimal Header Strip floating cleanly over full-bleed film */}
      <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-4 sm:px-8 pt-[max(1rem,env(safe-area-inset-top))] pb-6 bg-gradient-to-b from-[#EAE0CE]/60 via-[#EAE0CE]/20 to-transparent">
        <span className="font-serif text-xs sm:text-sm tracking-[0.2em] uppercase text-[#39271F] font-semibold drop-shadow-[0_1px_0_rgba(250,244,234,0.6)]">
          Kora &amp; Katha · 1984 Keepsake
        </span>
        <button
          type="button"
          onClick={handleSkipToSite}
          className="font-ui text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase px-3.5 py-2 min-h-[44px] rounded-full border border-[#39271F]/25 bg-[#FAF4EA]/92 hover:bg-[#FAF4EA] text-[#39271F] transition-colors shadow-xs"
        >
          Enter Atelier →
        </button>
      </div>

      {/* Full-Viewport Real Moving Hand Unwrapping Film (covers 100% of phone & desktop screens) */}
      <div
        onClick={handleTapFilm}
        className="absolute inset-0 z-0 w-full h-full overflow-hidden bg-[#DFCEB4] cursor-pointer"
      >
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => beginWebsiteReveal(350)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle warm film edge shading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_54px_rgba(57,39,31,0.22)]"
        />

        {/* Aspect-locked overlay aligned strictly to object-cover video coordinates on every viewport */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
            isPortrait
              ? 'w-[max(100vw,calc(100dvh*9/16))] h-[max(100dvh,calc(100vw*16/9))]'
              : 'w-[max(100vw,calc(100dvh*4/3))] h-[max(100dvh,calc(100vw*3/4))]'
          }`}
        >
          {/* Hand-inked calligraphy blooming right onto the open cotton rag area of the unwrapped card */}
          <div
            className={`absolute flex flex-col items-center justify-center text-center px-2 transition-all duration-[850ms] ease-out ${
              isPortrait
                ? 'left-[28%] right-[30%] top-[56.5%] bottom-[27%]'
                : 'left-[35%] right-[24%] top-[44%] bottom-[24%]'
            } ${showCardCalligraphy ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'}`}
          >
            <span
              className={`font-serif tracking-[0.2em] uppercase text-[#5C4936] font-semibold leading-tight ${
                isPortrait ? 'text-[9px] sm:text-[11px]' : 'text-[10px] sm:text-xs lg:text-sm'
              }`}
            >
              Every Little Treasure Exists Only Once
            </span>
            <p
              className={`font-script text-[#8E4335] leading-none mt-1 sm:mt-1.5 drop-shadow-[0_1px_0_rgba(250,244,234,0.65)] ${
                isPortrait
                  ? 'text-[1.4rem] sm:text-[2rem]'
                  : 'text-2xl sm:text-4xl lg:text-5xl'
              }`}
            >
              Made Once. Loved Forever.
            </p>
          </div>
        </div>

        {/* Clean fallback tap prompt ONLY if device low-power mode blocks autoplay */}
        {isPausedFallback && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#39271F]/20 backdrop-blur-[1px]">
            <button
              type="button"
              onClick={handleTapFilm}
              className="font-ui text-xs sm:text-sm font-medium tracking-[0.14em] uppercase px-6 py-3 min-h-[44px] rounded-full bg-[#39271F]/90 text-[#F3EBDD] hover:bg-[#A65F4F] transition-colors shadow-lg"
            >
              Tap to Unwrap Keepsake
            </button>
          </div>
        )}
      </div>

      {/* Quiet bottom status whisper anchored above safe-area */}
      <p className="pointer-events-none absolute bottom-0 inset-x-0 z-30 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-8 px-4 font-script text-xl sm:text-2xl lg:text-[1.7rem] text-[#8E4335] text-center drop-shadow-[0_1px_2px_rgba(250,244,234,0.85)] bg-gradient-to-t from-[#EAE0CE]/55 via-[#EAE0CE]/20 to-transparent">
        {currentTime < 1.8 && 'Breaking the wax seal...'}
        {currentTime >= 1.8 && currentTime < 3.1 && 'Unwrapping your keepsake letter...'}
        {currentTime >= 3.1 && 'Welcome inside Kora & Katha'}
      </p>
    </div>
  );
};
