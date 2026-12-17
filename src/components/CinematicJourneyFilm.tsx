import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import posterFilm from '../assets/images/wax_step1_melting_1797418016174.jpg';
import posterExpanded from '../assets/images/bengali_artisan_hands_1797406887635.jpg';

interface JourneyScene {
  index: number;
  start: number;
  end: number;
  caption: string;
  isFinale?: boolean;
}

export const JOURNEY_SCENES: JourneyScene[] = [
  { index: 1, start: 0, end: 2, caption: 'It begins with an emotion.' },
  { index: 2, start: 2, end: 4, caption: 'Words written from the heart.' },
  { index: 3, start: 4, end: 6, caption: 'Every detail matters.' },
  { index: 4, start: 6, end: 8, caption: 'Sealed with love.' },
  { index: 5, start: 8, end: 10, caption: 'A little touch of nature.' },
  { index: 6, start: 10, end: 12, caption: 'Choosing the perfect vessel.' },
  { index: 7, start: 12, end: 14, caption: 'Sculpted with creativity.' },
  { index: 8, start: 14, end: 16, caption: 'A fragrance. A feeling. A moment.' },
  { index: 9, start: 16, end: 18, caption: 'Little treasures, made by hand.' },
  { index: 10, start: 18, end: 20, caption: 'Not Just Handmade. Made With Emotion.', isFinale: true },
];

const DURATION_SECONDS = 20;

export const HeroPictureToFilmCard: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (!showVideo) {
      const timer = window.setTimeout(() => {
        setShowVideo(true);
      }, 3500);
      return () => window.clearTimeout(timer);
    }

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.muted = isMuted;
      videoEl.play().catch(() => {});
    }
  }, [showVideo, isMuted]);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.volume = 0.5;
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const activeScene =
    JOURNEY_SCENES.find((scene) => currentTime >= scene.start && currentTime < scene.end) ||
    JOURNEY_SCENES[JOURNEY_SCENES.length - 1];

  const progressPercent = Math.min(100, Math.max(0, (currentTime / DURATION_SECONDS) * 100));

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-[#D4B88B] p-1 border border-[#7E5534]/50 shadow-inner">
      <img
        src="/assets/aistudio/IMG_2651_8a60e8f6.jpeg"
        alt="Handmade Botanical Envelope & Letter"
        className={`w-full h-full object-cover filter sepia-[0.14] transition-opacity duration-1000 ease-in-out ${
          showVideo ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <video
        ref={videoRef}
        src="/assets/craft-journey-20s-9x16.mp4"
        muted={isMuted}
        playsInline
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setShowVideo(false);
          setCurrentTime(0);
        }}
        className={`absolute inset-1 w-[calc(100%-0.5rem)] h-[calc(100%-0.5rem)] object-cover transition-opacity duration-1000 ease-in-out ${
          showVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      <div
        className={`pointer-events-none absolute inset-1 transition-opacity duration-700 ${
          showVideo ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#19110C]/85 via-[#19110C]/20 to-transparent"
        />

        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? 'Unmute ambient music' : 'Mute ambient music'}
          className={`pointer-events-auto absolute top-2.5 right-2.5 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-[#1C140F]/75 hover:bg-[#1C140F]/90 border border-[#E6C999]/40 text-[#FAF3E6] transition-colors ${
            showVideo ? '' : 'pointer-events-none'
          }`}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#E6C999]" />}
        </button>

        <div className="absolute inset-x-0 bottom-4 z-10 px-4 text-center">
          <div key={activeScene.index} className="animate-fadeIn">
            <p
              className={`font-serif text-[#FAF2E4] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] text-balance ${
                activeScene.isFinale
                  ? 'text-base sm:text-lg font-semibold tracking-wide'
                  : 'italic text-sm sm:text-base tracking-wide'
              }`}
            >
              {activeScene.caption}
            </p>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#FAF6EE]/15 z-20">
          <div
            className="h-full bg-gradient-to-r from-[#D7AE76] via-[#E9C9B8] to-[#E6C999]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export const CinematicJourneyFilm: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isInView, setIsInView] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Only decode & play when visible on screen so offscreen scrolling remains silky smooth
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = isMuted;
    if (isInView) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [isDesktop, isInView, isMuted]);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.volume = 0.55;
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const activeScene =
    JOURNEY_SCENES.find((scene) => currentTime >= scene.start && currentTime < scene.end) ||
    JOURNEY_SCENES[JOURNEY_SCENES.length - 1];

  const progressPercent = Math.min(100, Math.max(0, (currentTime / DURATION_SECONDS) * 100));
  const videoSrc = isDesktop
    ? '/assets/craft-journey-20s-16x9.mp4'
    : '/assets/craft-journey-20s-9x16.mp4';

  return (
    <div
      ref={containerRef}
      data-journey-stop="film"
      data-journey-group="film"
      className="relative mx-auto w-full max-w-[360px] md:max-w-none aspect-[9/16] md:aspect-[16/9] rounded-2xl overflow-hidden bg-[#1D1510] shadow-2xl border border-[#C9A875]/35 select-none"
    >
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        poster={posterFilm}
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime % DURATION_SECONDS)}
        className="w-full h-full object-cover"
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          activeScene.isFinale
            ? 'bg-gradient-to-t from-[#19110C]/85 via-[#19110C]/35 to-[#19110C]/20'
            : 'bg-gradient-to-t from-[#19110C]/82 via-[#19110C]/22 to-transparent'
        }`}
      />

      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? 'Unmute ambient music' : 'Mute ambient music'}
        className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-[#1C140F]/75 hover:bg-[#1C140F]/90 border border-[#E6C999]/40 text-[#FAF3E6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C999]"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#E6C999]" />}
      </button>

      <div
        className={`pointer-events-none absolute inset-x-0 z-10 px-6 sm:px-10 text-center transition-all duration-500 ${
          activeScene.isFinale ? 'bottom-10 sm:bottom-14' : 'bottom-7 sm:bottom-10'
        }`}
      >
        <div key={activeScene.index} className="animate-fadeIn space-y-1.5">
          {activeScene.isFinale ? (
            <p className="font-serif text-xl sm:text-3xl md:text-4xl font-semibold tracking-wide text-[#FFF8EE] drop-shadow-[0_2px_16px_rgba(0,0,0,0.65)] text-balance">
              {activeScene.caption}
            </p>
          ) : (
            <p className="font-serif italic text-lg sm:text-2xl md:text-[1.75rem] tracking-wide text-[#FAF2E4] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] text-balance">
              {activeScene.caption}
            </p>
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#FAF6EE]/15 z-20">
        <div
          className="h-full bg-gradient-to-r from-[#D7AE76] via-[#E9C9B8] to-[#E6C999]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
};

export const ExpandedStoryVideoSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isInView, setIsInView] = useState<boolean>(false);
  const [hasEnteredView, setHasEnteredView] = useState<boolean>(false);
  const [graphicCycle, setGraphicCycle] = useState<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setIsInView(visible);
        if (visible) {
          setHasEnteredView(true);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = isMuted;
    videoEl.preservesPitch = true;
    if (isInView) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [isDesktop, isInView, isMuted]);

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const videoEl = e.currentTarget;
    const t = videoEl.currentTime;

    let targetRate = 1.0;
    if (t >= 5.6 && t < 6.2) {
      targetRate = 1.0 - ((t - 5.6) / 0.6) * 0.45;
    } else if (t >= 6.2 && t <= 12.2) {
      targetRate = 0.55;
    } else if (t > 12.2 && t <= 12.8) {
      targetRate = 0.55 + ((t - 12.2) / 0.6) * 0.45;
    }

    if (Math.abs(videoEl.playbackRate - targetRate) > 0.03) {
      videoEl.playbackRate = targetRate;
    }

    setCurrentTime(t % DURATION_SECONDS);
  };

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.volume = 0.55;
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const activeScene =
    JOURNEY_SCENES.find((scene) => currentTime >= scene.start && currentTime < scene.end) ||
    JOURNEY_SCENES[JOURNEY_SCENES.length - 1];

  const progressPercent = Math.min(100, Math.max(0, (currentTime / DURATION_SECONDS) * 100));
  const videoSrc = isDesktop
    ? '/assets/craft-journey-20s-16x9.mp4'
    : '/assets/craft-journey-20s-9x16.mp4';

  return (
    <section
      ref={sectionRef}
      aria-label="Enlarged Atelier Craft Film"
      className="relative z-20 w-full overflow-hidden bg-[#39271F] min-h-[70vh] sm:min-h-[82vh] lg:min-h-[90vh] flex items-end justify-center border-b border-dashed border-[#A65F4F]/45 select-none"
    >
      <div
        data-journey-stop="hero-moved-film"
        data-journey-group="film-showcase"
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={posterExpanded}
          muted={isMuted}
          playsInline
          preload="metadata"
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => {
            const v = videoRef.current;
            if (v) {
              v.playbackRate = 1.0;
              v.currentTime = 0;
              v.play().catch(() => {});
            }
            setGraphicCycle((c) => c + 1);
          }}
          style={{ animationPlayState: isInView ? 'running' : 'paused' }}
          className="w-full h-full object-cover animate-video-enlarge"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#39271F]/55 via-transparent to-[#39271F]/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 sm:h-28 bg-gradient-to-b from-[#EFE5D4]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32 bg-gradient-to-t from-[#39271F]/90 via-[#39271F]/35 to-transparent"
      />

      {hasEnteredView && (
        <div
          key={graphicCycle}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <svg
            viewBox="0 0 1200 700"
            preserveAspectRatio="none"
            className="w-full h-full opacity-90"
            fill="none"
          >
            <rect
              x="28"
              y="28"
              width="1144"
              height="644"
              rx="10"
              stroke="#E7D9C3"
              strokeWidth="1.25"
              strokeDasharray="10 8"
              className="animate-stroke-fade"
            />
            <path
              d="M 48 110 L 48 48 L 110 48 M 1152 110 L 1152 48 L 1090 48 M 48 590 L 48 652 L 110 652 M 1152 590 L 1152 652 L 1090 652"
              stroke="#A65F4F"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="animate-stroke-fade"
            />
          </svg>

          <svg
            viewBox="0 0 180 180"
            className="animate-botanical-fadeout absolute top-4 left-4 sm:top-8 sm:left-8 w-28 sm:w-40 lg:w-48 text-[#E7D9C3]"
            fill="none"
          >
            <path
              d="M 20 155 C 45 110, 75 75, 130 30 M 62 96 C 48 75, 46 56, 62 46 C 72 64, 70 84, 62 96 Z M 92 66 C 110 56, 130 62, 138 78 C 118 84, 102 78, 92 66 Z M 44 122 C 26 112, 18 96, 26 82 C 42 92, 48 108, 44 122 Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-stroke-fade"
            />
          </svg>
          <svg
            viewBox="0 0 180 180"
            className="animate-botanical-fadeout absolute bottom-8 right-4 sm:bottom-10 sm:right-8 w-28 sm:w-40 lg:w-48 text-[#E7D9C3] rotate-180"
            fill="none"
          >
            <path
              d="M 20 155 C 45 110, 75 75, 130 30 M 62 96 C 48 75, 46 56, 62 46 C 72 64, 70 84, 62 96 Z M 92 66 C 110 56, 130 62, 138 78 C 118 84, 102 78, 92 66 Z M 44 122 C 26 112, 18 96, 26 82 C 42 92, 48 108, 44 122 Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-stroke-fade"
            />
          </svg>

          <div className="animate-graphic-fadeout absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span className="font-ui text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#E7D9C3] mb-3 px-4 py-1.5 rounded-full border border-[#E7D9C3]/45 bg-[#39271F]/75">
              Atelier Motion Study · 1-of-1
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F3EBDD] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] text-balance max-w-3xl">
              Not Just Handmade.
              <span className="block font-script font-normal text-4xl sm:text-6xl lg:text-7xl text-[#E7D9C3] mt-1">
                Made With Emotion.
              </span>
            </h2>
            <svg viewBox="0 0 280 28" className="w-48 sm:w-64 h-6 mt-3 text-[#E7D9C3]" fill="none">
              <path
                d="M 10 15 C 68 4, 130 24, 198 11 C 232 5, 256 14, 270 10"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="animate-stroke-fade"
              />
            </svg>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? 'Unmute ambient music' : 'Mute ambient music'}
        className="absolute top-5 right-5 sm:top-7 sm:right-7 z-30 flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#39271F]/80 hover:bg-[#39271F] border border-[#D6C6AE]/50 text-[#F3EBDD] transition-colors min-h-[44px] min-w-[44px] font-ui text-xs"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#E7D9C3]" />}
        <span className="hidden sm:inline">{isMuted ? 'Sound Off' : 'Sound On'}</span>
      </button>

      <div className="relative z-20 w-full max-w-4xl mx-auto px-6 pb-10 sm:pb-14 text-center pointer-events-none">
        <div key={activeScene.index} className="animate-fadeIn min-h-[3.5rem] flex flex-col items-center justify-end">
          <p
            className={`font-serif text-[#F3EBDD] drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)] text-balance ${
              activeScene.isFinale
                ? 'text-xl sm:text-3xl lg:text-4xl font-semibold tracking-wide'
                : 'italic text-lg sm:text-2xl lg:text-3xl tracking-wide'
            }`}
          >
            {activeScene.caption}
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#F3EBDD]/20 z-30">
        <div
          className="h-full bg-gradient-to-r from-[#A65F4F] via-[#E7D9C3] to-[#F3EBDD]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </section>
  );
};
