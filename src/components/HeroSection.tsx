import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface CalloutState {
  id: number;
  text: string;
  position: 'left' | 'right' | 'center';
}

interface HeroSectionProps {
  onOpenInquiry: (topic?: string) => void;
}

const FRAME_COUNT = 27;
const GAZE_FRAMES = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/assets/aistudio/gaze/gaze_${String(i + 1).padStart(2, '0')}.jpg`
);

const LEFT_CALLOUTS = ['Over there?', 'Take a look around.', 'Glad you’re here.'];
const RIGHT_CALLOUTS = ['Hey, over there!', 'Who’s there?', 'Catching your eye.'];

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  posX: number,
  posY: number,
  mirror: boolean,
  alpha: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasW / canvasH;

  let drawW = canvasW;
  let drawH = canvasH;
  if (canvasRatio > imgRatio) {
    drawH = canvasW / imgRatio;
  } else {
    drawW = canvasH * imgRatio;
  }

  const offsetX = (canvasW - drawW) * posX;
  const offsetY = (canvasH - drawH) * posY;

  ctx.save();
  ctx.globalAlpha = alpha;
  if (mirror) {
    // Mirror around the subject's visual center so head stays anchored in place
    const pivotX = offsetX + drawW * 0.5;
    ctx.translate(pivotX, 0);
    ctx.scale(-1, 1);
    ctx.translate(-pivotX, 0);
  }
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  ctx.restore();
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const noticeVideoRef = useRef<HTMLVideoElement | null>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(FRAME_COUNT).fill(null));

  const targetGazeRef = useRef(0); // -1 (full left) ... 0 (center) ... +1 (full right)
  const currentGazeRef = useRef(0);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });
  const isPlayingSmileRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const calloutTimerRef = useRef<number | null>(null);
  const smileTimerRef = useRef<number | null>(null);
  const lastSideCalloutRef = useRef<number>(0);
  const lastSideRef = useRef<'left' | 'right' | 'center'>('center');

  const [showSmileVideo, setShowSmileVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [spotlight, setSpotlight] = useState({ x: 60, y: 42 });
  const [callout, setCallout] = useState<CalloutState | null>(null);
  const [framesReady, setFramesReady] = useState(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Preload all 27 gaze frames for instant zero-lag cursor alignment
  useEffect(() => {
    let active = true;
    let loaded = 0;

    GAZE_FRAMES.forEach((src, index) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (!active) return;
        framesRef.current[index] = img;
        loaded += 1;
        if (index === 0 || loaded === 1) {
          setFramesReady(true);
        }
      };
      img.src = src;
    });

    return () => {
      active = false;
    };
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (calloutTimerRef.current) window.clearTimeout(calloutTimerRef.current);
      if (smileTimerRef.current) window.clearTimeout(smileTimerRef.current);
    };
  }, []);

  // 60fps canvas gaze-tracking loop aligned directly with cursor position
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      // Smooth exponential damping toward live cursor gaze target
      const lerpFactor = reducedMotionRef.current ? 1 : 0.14;
      currentGazeRef.current += (targetGazeRef.current - currentGazeRef.current) * lerpFactor;
      currentTiltRef.current.x += (targetTiltRef.current.x - currentTiltRef.current.x) * 0.12;
      currentTiltRef.current.y += (targetTiltRef.current.y - currentTiltRef.current.y) * 0.12;

      const w = canvas.width;
      const h = canvas.height;

      // Solid deep-olive anchor match behind any edge rounding
      ctx.fillStyle = '#2b2f1e';
      ctx.fillRect(0, 0, w, h);

      const isDesktop = window.innerWidth >= 768;
      const posX = isDesktop ? 0.54 : 0.5;
      const posY = isDesktop ? 0.18 : 0.2;

      const gaze = currentGazeRef.current;
      const absGaze = Math.min(1, Math.abs(gaze));
      const frameFloat = absGaze * (FRAME_COUNT - 1);
      const idxLow = Math.floor(frameFloat);
      const idxHigh = Math.min(FRAME_COUNT - 1, idxLow + 1);
      const blend = frameFloat - idxLow;

      const frame0 = framesRef.current[0];
      const imgLow = framesRef.current[idxLow] || frame0;
      const imgHigh = framesRef.current[idxHigh] || imgLow;

      if (imgLow) {
        const shouldMirror = gaze < 0;
        // Subtle gentle cross-blend near dead center so mirroring never snaps
        if (absGaze < 0.12 && frame0) {
          const sideWeight = absGaze / 0.12;
          drawCoverImage(ctx, frame0, w, h, posX, posY, false, 1);
          drawCoverImage(ctx, imgLow, w, h, posX, posY, shouldMirror, sideWeight);
        } else {
          drawCoverImage(ctx, imgLow, w, h, posX, posY, shouldMirror, 1);
          if (imgHigh && imgHigh !== imgLow && blend > 0.02) {
            drawCoverImage(ctx, imgHigh, w, h, posX, posY, shouldMirror, blend);
          }
        }
      }

      // Gentle directional depth movement aligned WITH cursor
      if (!reducedMotionRef.current) {
        canvas.style.transform = `translate3d(${(currentTiltRef.current.x * 6).toFixed(2)}px, ${(
          currentTiltRef.current.y * 4
        ).toFixed(2)}px, 0) scale(1.03)`;
      } else {
        canvas.style.transform = 'none';
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [framesReady]);

  const showFloatingCallout = useCallback((text: string, position: CalloutState['position']) => {
    if (calloutTimerRef.current) window.clearTimeout(calloutTimerRef.current);
    setCallout({ id: Date.now(), text, position });
    calloutTimerRef.current = window.setTimeout(() => {
      setCallout(null);
    }, 2600);
  }, []);

  const handleSmileEnded = useCallback(() => {
    if (smileTimerRef.current) window.clearTimeout(smileTimerRef.current);
    isPlayingSmileRef.current = false;
    setShowSmileVideo(false);
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'touch') return;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;

      // Update ambient cursor spotlight
      setSpotlight({
        x: Math.max(0, Math.min(100, relX * 100)),
        y: Math.max(0, Math.min(100, relY * 100)),
      });

      // Christy's head sits around 64% from left on desktop (container offset right) and 50% on mobile
      const isDesktop = rect.width >= 768;
      const faceCenterX = isDesktop ? 0.62 : 0.5;
      const faceCenterY = 0.34;

      const rawDx = (relX - faceCenterX) / 0.34;
      const clampedGaze = Math.max(-1, Math.min(1, rawDx));
      targetGazeRef.current = clampedGaze;

      targetTiltRef.current = {
        x: Math.max(-1, Math.min(1, (relX - faceCenterX) * 1.6)),
        y: Math.max(-1, Math.min(1, (relY - faceCenterY) * 1.4)),
      };

      // If greeting smile is active and user moves far away, hand control straight back to gaze
      if (isPlayingSmileRef.current && Math.abs(clampedGaze) > 0.45) {
        if (smileTimerRef.current) window.clearTimeout(smileTimerRef.current);
        isPlayingSmileRef.current = false;
        setShowSmileVideo(false);
      }

      if (!isPlayingSmileRef.current) {
        if (clampedGaze > 0.25) {
          if (lastSideRef.current !== 'right') {
            lastSideRef.current = 'right';
            const now = Date.now();
            if (now - lastSideCalloutRef.current > 4200 && clampedGaze > 0.65) {
              lastSideCalloutRef.current = now;
              showFloatingCallout(
                RIGHT_CALLOUTS[Math.floor(now / 1000) % RIGHT_CALLOUTS.length],
                'right'
              );
            }
          }
        } else if (clampedGaze < -0.25) {
          if (lastSideRef.current !== 'left') {
            lastSideRef.current = 'left';
            const now = Date.now();
            if (now - lastSideCalloutRef.current > 4200 && clampedGaze < -0.65) {
              lastSideCalloutRef.current = now;
              showFloatingCallout(
                LEFT_CALLOUTS[Math.floor(now / 1000) % LEFT_CALLOUTS.length],
                'left'
              );
            }
          }
        } else {
          lastSideRef.current = 'center';
        }
      }
    },
    [showFloatingCallout]
  );

  const handlePointerLeave = useCallback(() => {
    targetGazeRef.current = 0;
    targetTiltRef.current = { x: 0, y: 0 };
    lastSideRef.current = 'center';
  }, []);

  const toggleSound = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (noticeVideoRef.current) {
      noticeVideoRef.current.muted = nextMuted;
    }
  }, [isMuted]);

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="olive-studio-bg relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-20 pb-8 md:pb-10"
    >
      {/* Seamless Deep-Olive Interactive Video Stage */}
      <div className="olive-studio-bg pointer-events-none absolute inset-0 overflow-hidden">
        {/* Subtle burnt-orange ambient cursor spotlight */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 transition-opacity duration-500"
          style={{
            background: `radial-gradient(560px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 72, 0, 0.085), transparent 65%)`,
          }}
        />

        {/* Subject Container */}
        <div className="absolute inset-0 flex items-center justify-center md:justify-end">
          <div className="relative h-full w-full overflow-hidden md:w-[88%] lg:w-[82%] max-w-[1440px]">
            {/* Crisp poster fallback immediately visible before first canvas draw */}
            <img
              src={PROFILE.media.portrait}
              alt="Christy Silas seated behind her laptop"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-[50%_20%] md:object-[54%_18%]"
            />

            {/* 60fps cursor-aligned head & gaze tracking canvas */}
            <canvas
              ref={canvasRef}
              aria-label="Interactive portrait of Christy Silas following cursor movement"
              className={`absolute inset-0 h-full w-full will-change-transform transition-opacity duration-300 ${
                framesReady ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Warm greeting smile video layer (matching same hairstyle/scene) */}
            <video
              ref={noticeVideoRef}
              src={PROFILE.media.noticeVideo}
              poster={PROFILE.media.portrait}
              muted={isMuted}
              playsInline
              preload="auto"
              onEnded={handleSmileEnded}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover object-[50%_20%] md:object-[54%_18%] transition-opacity duration-500 ease-out ${
                showSmileVideo ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Gentle deep-olive atmospheric veil unifying native studio backdrop with #2b2f1e */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#2b2f1e]/18 mix-blend-multiply"
            />

            {/* Deep radial & edge feathering melting all borders smoothly into #2b2f1e */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 68% 72% at 54% 42%, transparent 32%, rgba(43, 47, 30, 0.72) 76%, #2b2f1e 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#2b2f1e] via-[#2b2f1e]/75 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#2b2f1e] to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#2b2f1e] to-transparent"
            />
          </div>
        </div>

        {/* Measured readability scrim on left for headline typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2b2f1e]/94 via-[#2b2f1e]/60 to-transparent md:w-[60%]"
        />
        {/* Extra mobile readability scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2b2f1e] via-[#2b2f1e]/48 to-[#2b2f1e]/35 md:hidden"
        />
        {/* Bottom fade smoothly grounding hero */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#202316] via-[#2b2f1e]/78 to-transparent"
        />
        {/* Subtle overhead specular studio reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 38%, transparent 100%)',
          }}
        />
      </div>

      {/* Playful floating italic callout */}
      {callout && (
        <div
          key={callout.id}
          aria-live="polite"
          className={`pointer-events-none absolute z-20 animate-callout-float hidden sm:block ${
            callout.position === 'right'
              ? 'right-[10%] md:right-[12%] top-[34%]'
              : callout.position === 'center'
                ? 'left-1/2 md:left-[62%] -translate-x-1/2 top-[22%]'
                : 'left-[44%] top-[28%]'
          }`}
        >
          <span className="font-serif text-xl md:text-2xl italic tracking-tight text-[#e9eae8] drop-shadow-[0_4px_18px_rgba(24,26,16,0.9)]">
            {callout.text}
          </span>
        </div>
      )}

      {/* Main Hero Content Overlay */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-end md:items-center px-6 md:px-10">
        <div className="w-full max-w-xl pb-16 pt-28 md:pb-8 md:pt-8">
          <p className="font-serif text-xl italic text-[#ff6a2e] md:text-2xl">
            {PROFILE.heroKicker}
          </p>

          <h1 className="mt-2 font-serif text-[clamp(2.75rem,5.4vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.025em] text-[#e9eae8]">
            {PROFILE.fullName}
          </h1>

          <p className="mt-3 text-base font-medium text-[#e9eae8]/92 md:text-lg">
            {PROFILE.role}
          </p>

          {/* Unboxed clean specialty metadata */}
          <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#c0c2b9]">
            {PROFILE.heroSpecialties.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#ff4800]">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </span>
            ))}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#portfolio"
              className="gloss-btn-accent inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0"
            >
              <span className="relative z-10">View Portfolio</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenInquiry('AI Web App')}
              className="gloss-btn-glass-dark inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-medium text-[#e9eae8] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="relative z-10">Work With Me</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue & Sound Control */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <div className="hidden sm:block w-10" aria-hidden="true" />

        <div className="flex flex-col items-center">
          <a
            href="#portfolio"
            className="group inline-flex flex-col items-center gap-1.5 text-xs text-[#c0c2b9] transition-colors hover:text-[#e9eae8]"
          >
            <span>Scroll to see the portfolio</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#ff4800] transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? 'Enable subtle studio sound' : 'Mute studio sound'}
          title={isMuted ? 'Enable studio sound' : 'Mute studio sound'}
          className="gloss-btn-glass-dark inline-flex h-10 w-10 items-center justify-center rounded-full text-[#e9eae8] cursor-pointer"
        >
          <span className="relative z-10">
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </span>
        </button>
      </div>
    </section>
  );
}
