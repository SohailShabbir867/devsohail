import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FiPause, FiPlay, FiVolume2 } from 'react-icons/fi';
import {
  INTRO_CAPTION_SEGMENTS,
  INTRO_POSTER_SRC,
  INTRO_TOTAL_SECONDS,
  INTRO_VIDEO_SRC,
} from '../data/constants';

const PLAYBACK_RATE = 0.78;

const FLOATING_BADGES = [
  {
    label: 'Full-Stack MERN',
    dotColor: '#FF4D88',
    positionClass: 'left-0 top-[14%] sm:-left-6 lg:-left-10',
    delay: 0,
  },
  {
    label: 'AI Agents & MCP',
    dotColor: '#F59E0B',
    positionClass: 'right-0 top-[18%] sm:-right-6 lg:-right-8',
    delay: 0.5,
  },
  {
    label: 'React & Next.js',
    dotColor: '#2DD4BF',
    positionClass: 'left-1 bottom-[24%] sm:-left-8 lg:-left-12',
    delay: 1.0,
  },
  {
    label: 'Cloud & Automation',
    dotColor: '#818CF8',
    positionClass: 'right-1 bottom-[26%] sm:-right-8 lg:-right-10',
    delay: 1.5,
  },
];

const formatTime = (seconds: number, total: number) => {
  const clamped = Math.max(0, Math.min(total, Math.floor(seconds)));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const formatShort = (seconds: number, total: number) => {
  const clamped = Math.max(0, Math.min(total, Math.floor(seconds)));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

const HeroAvatar = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(INTRO_TOTAL_SECONDS);
  const [audioEnergy, setAudioEnergy] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  isPlayingRef.current = isPlaying;

  // Subtle cursor parallax tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 130, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 130, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const setupAnalyser = useCallback((video: HTMLVideoElement) => {
    if (audioCtxRef.current || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.65;
      const src = ctx.createMediaElementSource(video);
      src.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sourceNodeRef.current = src;
    } catch {
      /* continue cleanly without analyser */
    }
  }, []);

  const startLoop = useCallback(
    (video: HTMLVideoElement) => {
      stopLoop();
      const freqData = new Uint8Array(analyserRef.current?.frequencyBinCount ?? 32);
      const tick = () => {
        if (!isPlayingRef.current) return;
        const t = video.currentTime;
        const total =
          Number.isFinite(video.duration) && video.duration > 0
            ? video.duration
            : INTRO_TOTAL_SECONDS;
        setElapsed(t);
        setDuration(total);

        let energy = 0.35 + Math.abs(Math.sin(t * 7.2)) * 0.35;
        if (analyserRef.current) {
          analyserRef.current.getByteFrequencyData(freqData);
          let sum = 0;
          const bins = Math.min(18, freqData.length);
          for (let i = 1; i < bins; i++) sum += freqData[i];
          energy = Math.min(1, sum / ((bins - 1) * 120));
        }
        setAudioEnergy(energy);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [stopLoop],
  );

  const resetIntro = useCallback(() => {
    stopLoop();
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    isPlayingRef.current = false;
    setIsPlaying(false);
    setVideoStarted(false);
    setElapsed(0);
    setAudioEnergy(0);
  }, [stopLoop]);

  useEffect(() => {
    return () => {
      stopLoop();
      if (videoRef.current) videoRef.current.pause();
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, [stopLoop]);

  const toggleIntro = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlayingRef.current) {
      resetIntro();
      return;
    }

    try {
      setupAnalyser(video);
      if (audioCtxRef.current?.state === 'suspended') {
        await audioCtxRef.current.resume();
      }
      video.currentTime = 0;
      video.preservesPitch = true;
      video.playbackRate = PLAYBACK_RATE;
      await video.play();
      isPlayingRef.current = true;
      setIsPlaying(true);
      setVideoStarted(true);
      startLoop(video);
    } catch {
      /* fallback: if WebM playback blocked, keep crisp poster */
      resetIntro();
    }
  };

  const handleScrub = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    const video = videoRef.current;
    if (!video || !isPlaying) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const target = ratio * duration;
    video.currentTime = target;
    setElapsed(target);
  };

  const handleStageMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeCaption =
    INTRO_CAPTION_SEGMENTS.find(
      (seg) => elapsed >= seg.startSec && elapsed < seg.endSec,
    )?.text ?? INTRO_CAPTION_SEGMENTS[0].text;

  const displayElapsed = elapsed / PLAYBACK_RATE;
  const displayDuration = duration / PLAYBACK_RATE;
  const progressPercent = Math.min(100, (elapsed / Math.max(1, duration)) * 100);
  const barMultipliers = [0.42, 0.78, 0.6, 1.0, 0.68, 0.88, 0.48];

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Main Orb + Orbit + Transparent Veo 3.1 Video Stage */}
      <div
        onMouseMove={handleStageMove}
        onMouseLeave={handleStageLeave}
        style={{ perspective: 1000 }}
        className="relative flex aspect-square w-full max-w-[330px] items-center justify-center sm:max-w-[420px] lg:max-w-[455px]"
      >
        {/* Voice-Reactive Outer Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#FF014F] blur-[100px] transition-all duration-150"
          style={{
            opacity: isPlaying ? 0.34 + audioEnergy * 0.28 : 0.24,
            transform: isPlaying ? `scale(${1 + audioEnergy * 0.06})` : 'scale(1)',
          }}
        />

        {/* Orbit Track Ring with Glowing Dots */}
        <div
          aria-hidden="true"
          className="avatar-orbit-spin pointer-events-none absolute inset-2 rounded-full border border-[#FF014F]/30 sm:inset-3"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#FF014F] shadow-[0_0_16px_rgba(255,1,79,0.95)]" />
          <span className="absolute bottom-[14%] left-[4%] h-2.5 w-2.5 rounded-full bg-[#FF4D88] shadow-[0_0_14px_rgba(255,77,136,0.9)]" />
          <span className="absolute right-[6%] top-[28%] h-2 w-2 rounded-full bg-[#FF85AD] shadow-[0_0_12px_rgba(255,133,173,0.85)]" />
        </div>

        {/* Dashed subtle inner ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-7 rounded-full border border-dashed border-ink/20 sm:inset-9"
        />

        {/* Glowing Crimson Backdrop Orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-9 rounded-full shadow-[0_26px_90px_-12px_rgba(255,1,79,0.62)] transition-transform duration-150 sm:inset-11"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, #FF5C91 0%, #E60047 44%, #820028 80%, #24040f 100%)',
            transform: isPlaying ? `scale(${1 + audioEnergy * 0.025})` : 'scale(1)',
          }}
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_72%_78%,rgba(255,255,255,0.14),transparent_55%)]" />
        </div>

        {/* Subtle Expanding Sound Rings While Speaking */}
        {isPlaying && !shouldReduceMotion && (
          <>
            <span
              aria-hidden="true"
              className="intro-ring pointer-events-none absolute inset-9 rounded-full border-2 border-[#FF5C91]/70 sm:inset-11"
            />
            <span
              aria-hidden="true"
              className="intro-ring intro-ring-delay pointer-events-none absolute inset-9 rounded-full border border-[#FF014F]/55 sm:inset-11"
            />
          </>
        )}

        {/* Interactive Clickable Transparent Veo 3.1 Avatar Video */}
        <motion.div
          style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
          className="relative z-20 flex h-[106%] w-full items-end justify-center"
        >
          <button
            type="button"
            onClick={() => void toggleIntro()}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? "Pause Sohail's intro video"
                : "Play Sohail's intro video"
            }
            title={
              isPlaying
                ? 'Click to pause intro video'
                : 'Click to hear Sohail introduce himself'
            }
            className="focus-ring group relative flex h-full w-[72%] cursor-pointer items-end justify-center rounded-[2.5rem] outline-none sm:w-[70%]"
          >
            {/* Matching Frame-0 Poster shown cleanly when idle (zero jump!) */}
            <img
              src={INTRO_POSTER_SRC}
              alt="3D avatar of Sohail Shabbir, Full Stack & AI Developer"
              width={446}
              height={1118}
              loading="eager"
              decoding="sync"
              {...({ fetchpriority: 'high' } as Record<string, string>)}
              className={`pointer-events-none h-full w-full select-none object-contain object-bottom drop-shadow-[0_22px_36px_rgba(0,0,0,0.52)] transition-opacity duration-150 ${
                videoStarted ? 'opacity-0' : 'opacity-100 avatar-breathe'
              }`}
            />

            {/* Transparent VP9 Alpha Video with native Veo 3.1 synced voice audio */}
            <video
              ref={videoRef}
              src={INTRO_VIDEO_SRC}
              poster={INTRO_POSTER_SRC}
              playsInline
              preload="none"
              onLoadedMetadata={(e) => {
                const d = e.currentTarget.duration;
                if (Number.isFinite(d) && d > 0) setDuration(d);
              }}
              onEnded={() => resetIntro()}
              className={`pointer-events-none absolute inset-0 h-full w-full select-none object-contain object-bottom drop-shadow-[0_22px_36px_rgba(0,0,0,0.52)] transition-opacity duration-150 ${
                videoStarted ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Subtle Hover Play Hint Pill */}
            {!isPlaying && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[18%] left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100"
              >
                <FiVolume2 size={12} className="text-[#FF5C91]" />
                Click to play
              </span>
            )}
          </button>
        </motion.div>

        {/* 4 Floating Skill Pill Badges */}
        {FLOATING_BADGES.map((badge) => (
          <motion.div
            key={badge.label}
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{
              duration: 4 + badge.delay * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: badge.delay,
            }}
            className={`pointer-events-none absolute z-30 hidden items-center gap-2 rounded-full border border-ink/15 bg-dark-100/90 px-3.5 py-2 text-[11.5px] font-semibold text-ink shadow-xl shadow-black/30 backdrop-blur-md sm:flex ${badge.positionClass}`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: badge.dotColor,
                boxShadow: `0 0 10px ${badge.dotColor}`,
              }}
            />
            <span className="whitespace-nowrap">{badge.label}</span>
          </motion.div>
        ))}

        {/* Centered Live Synced Caption Pill */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              key="live-caption"
              aria-live="polite"
              initial={{ opacity: 0, y: 12, x: '-50%', scale: 0.96 }}
              animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
              exit={{ opacity: 0, y: 8, x: '-50%', scale: 0.96 }}
              transition={{ duration: 0.24 }}
              className="pointer-events-none absolute bottom-3 left-1/2 z-40 w-[92%] max-w-[390px] rounded-2xl border border-[#FF014F]/45 bg-[#09090d]/95 px-4 py-3 text-left text-white shadow-2xl shadow-black/80 backdrop-blur-md"
            >
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1 flex h-4 shrink-0 items-center gap-[2.5px]"
                >
                  {[0.45, 0.9, 0.6, 1].map((m, bar) => (
                    <span
                      key={bar}
                      className="w-[2.5px] rounded-full bg-[#FF5C91] transition-[height] duration-75"
                      style={{
                        height: `${Math.max(4, Math.round(m * (5 + audioEnergy * 13)))}px`,
                      }}
                    />
                  ))}
                </span>
                <p className="text-xs font-medium leading-relaxed text-white sm:text-[13px]">
                  {activeCaption}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Synced "Say hi 👋 Hear my intro" Audio/Video Capsule Player with Scrubber */}
      <div className="relative z-30 mt-7 w-full max-w-[330px] overflow-hidden rounded-full border border-ink/15 bg-dark-100/95 px-3.5 py-2.5 shadow-2xl shadow-black/30 backdrop-blur-md transition-all hover:border-[#FF014F]/55 sm:mt-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void toggleIntro()}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? 'Pause intro video' : 'Play intro video'}
            className="focus-ring inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#D60044] text-white shadow-[0_6px_22px_rgba(255,1,79,0.5)] transition-transform hover:scale-105"
          >
            {isPlaying ? (
              <FiPause size={16} aria-hidden="true" />
            ) : (
              <FiPlay size={16} className="translate-x-[1px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => void toggleIntro()}
            className="focus-ring min-w-0 flex-1 cursor-pointer rounded text-left"
          >
            <p className="truncate text-[13px] font-bold text-ink">
              {isPlaying
                ? `Speaking… ${formatShort(displayElapsed, displayDuration)} / ${formatShort(displayDuration, displayDuration)}`
                : 'Say hi 👋 Watch my intro'}
            </p>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              {isPlaying
                ? `LIVE · ${formatTime(displayElapsed, displayDuration)} / ${formatTime(displayDuration, displayDuration)}`
                : `INTRO · 00:00 / ${formatTime(displayDuration, displayDuration)}`}
            </p>
          </button>

          {/* Real-time Audio-Reactive 7-Bar Waveform */}
          <span
            aria-hidden="true"
            className="mr-1 flex h-5 shrink-0 items-center gap-[2.5px]"
          >
            {barMultipliers.map((mult, i) => (
              <span
                key={i}
                className={`w-[2.5px] rounded-full transition-all duration-75 ${
                  isPlaying ? 'bg-[#FF4D88]' : 'bg-ink/30'
                }`}
                style={{
                  height: isPlaying
                    ? `${Math.max(4, Math.round(mult * (6 + audioEnergy * 15)))}px`
                    : `${Math.round(mult * 15)}px`,
                }}
              />
            ))}
          </span>
        </div>

        {/* Clickable Progress Scrubber */}
        <div
          role="progressbar"
          aria-valuenow={Math.round(displayElapsed)}
          aria-valuemin={0}
          aria-valuemax={Math.round(displayDuration)}
          aria-label="Introduction playback progress"
          onClick={handleScrub}
          className={`mt-2 h-[3.5px] w-full overflow-hidden rounded-full bg-ink/10 ${
            isPlaying ? 'cursor-pointer' : ''
          }`}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#D60044] via-[#FF014F] to-[#FF85AD] transition-[width] duration-75 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default HeroAvatar;
