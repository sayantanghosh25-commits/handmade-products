import React, { useEffect, useRef, useState, useCallback } from 'react';

interface Point {
  x: number;
  y: number;
  width: number;
  height: number;
  sectionGroup: string;
}

interface ConnectedImageJourneyProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

interface TrailGeometry {
  mainPath: string;
  xMarkPath: string;
  anchors: Array<{ x: number; y: number }>;
  markers: Array<{ x: number; y: number; type: 'heart' | 'star' | 'dot' }>;
  width: number;
  height: number;
}

// Deterministic subtle organic offset so hand-drawn curves never jitter on re-render
function organicWave(index: number, amplitude: number): number {
  const s = Math.sin(index * 2.17 + 0.7) * Math.cos(index * 1.31);
  return s * amplitude;
}

export function ConnectedImageJourney({ containerRef }: ConnectedImageJourneyProps) {
  const [geometry, setGeometry] = useState<TrailGeometry | null>(null);
  const [revealProgress, setRevealProgress] = useState<number>(1);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const computeTrail = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const width = container.scrollWidth;
    const height = container.scrollHeight;

    const stopNodes = Array.from(
      container.querySelectorAll<HTMLElement>('[data-journey-stop]')
    ).filter((el) => el.offsetParent !== null && el.getBoundingClientRect().height > 0);

    const endNode = container.querySelector<HTMLElement>('[data-journey-end]');

    if (stopNodes.length < 2) {
      setGeometry((prev) => (prev === null ? prev : null));
      return;
    }

    const points: Point[] = stopNodes.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - containerRect.left + r.width / 2,
        y: r.top - containerRect.top + r.height / 2,
        width: r.width,
        height: r.height,
        sectionGroup: el.dataset.journeyGroup || 'default',
      };
    });

    if (endNode && endNode.offsetParent !== null) {
      const r = endNode.getBoundingClientRect();
      points.push({
        x: r.left - containerRect.left + r.width / 2,
        y: r.top - containerRect.top + r.height / 2,
        width: r.width,
        height: r.height,
        sectionGroup: 'end',
      });
    }

    const isMobile = width < 768;
    const segments: string[] = [];
    const anchors: Array<{ x: number; y: number }> = [];
    const markers: Array<{ x: number; y: number; type: 'heart' | 'star' | 'dot' }> = [];

    const first = points[0];
    const startX = Math.max(24, first.x - first.width * 0.42 - (isMobile ? 20 : 60));
    const startY = Math.max(90, first.y - first.height * 0.38);
    segments.push(`M ${startX.toFixed(1)} ${startY.toFixed(1)}`);
    segments.push(
      `Q ${(startX + first.x) / 2} ${startY - 24}, ${first.x.toFixed(1)} ${first.y.toFixed(1)}`
    );
    anchors.push({ x: first.x, y: first.y });

    for (let i = 0; i < points.length - 1; i++) {
      const curr = points[i];
      const next = points[i + 1];
      const dx = next.x - curr.x;
      const dy = next.y - curr.y;
      const isSectionTransition = curr.sectionGroup !== next.sectionGroup;

      if (next.sectionGroup === 'end') {
        const loopX = Math.max(48, Math.min(width - 48, (curr.x + next.x) / 2 + (isMobile ? -40 : -90)));
        const loopY = curr.y + Math.min(110, Math.max(55, dy * 0.48));

        segments.push(
          `C ${(curr.x + organicWave(i, 20)).toFixed(1)} ${(curr.y + dy * 0.25).toFixed(1)}, ${(loopX - 52).toFixed(1)} ${(loopY - 46).toFixed(1)}, ${loopX.toFixed(1)} ${(loopY - 22).toFixed(1)}`
        );
        segments.push(
          `C ${(loopX + 44).toFixed(1)} ${(loopY - 22).toFixed(1)}, ${(loopX + 46).toFixed(1)} ${(loopY + 26).toFixed(1)}, ${loopX.toFixed(1)} ${(loopY + 24).toFixed(1)}`
        );
        segments.push(
          `C ${(loopX - 42).toFixed(1)} ${(loopY + 22).toFixed(1)}, ${(loopX - 36).toFixed(1)} ${(loopY - 18).toFixed(1)}, ${(loopX + 18).toFixed(1)} ${(loopY + 4).toFixed(1)}`
        );
        const endEntryX = next.x - 24;
        const endEntryY = next.y + 4;
        segments.push(
          `C ${(loopX + 75).toFixed(1)} ${(loopY + 38).toFixed(1)}, ${(endEntryX - 40).toFixed(1)} ${(endEntryY + 22).toFixed(1)}, ${endEntryX.toFixed(1)} ${endEntryY.toFixed(1)}`
        );
        markers.push({ x: loopX + 48, y: loopY - 26, type: 'heart' });
      } else if (isSectionTransition && Math.abs(dy) > 95) {
        const goLeft = i % 2 === 0;
        const marginX = isMobile
          ? goLeft
            ? 26
            : width - 26
          : goLeft
            ? Math.max(44, width * 0.08)
            : Math.min(width - 44, width * 0.92);
        const loopY = curr.y + dy * 0.52;

        segments.push(
          `C ${(curr.x + (goLeft ? -45 : 45)).toFixed(1)} ${(curr.y + dy * 0.22).toFixed(1)}, ${(marginX + (goLeft ? -16 : 16)).toFixed(1)} ${(loopY - 48).toFixed(1)}, ${marginX.toFixed(1)} ${(loopY - 18).toFixed(1)}`
        );
        const rLoop = isMobile ? 16 : 26;
        segments.push(
          `C ${(marginX + (goLeft ? rLoop : -rLoop)).toFixed(1)} ${(loopY - 18).toFixed(1)}, ${(marginX + (goLeft ? rLoop : -rLoop)).toFixed(1)} ${(loopY + 18).toFixed(1)}, ${marginX.toFixed(1)} ${(loopY + 16).toFixed(1)}`
        );
        segments.push(
          `C ${(marginX - (goLeft ? rLoop : -rLoop)).toFixed(1)} ${(loopY + 14).toFixed(1)}, ${(marginX - (goLeft ? rLoop * 0.6 : -rLoop * 0.6)).toFixed(1)} ${(loopY - 12).toFixed(1)}, ${(marginX + (goLeft ? 12 : -12)).toFixed(1)} ${(loopY + 6).toFixed(1)}`
        );
        segments.push(
          `C ${(marginX + (goLeft ? 48 : -48)).toFixed(1)} ${(loopY + 42).toFixed(1)}, ${(next.x + (goLeft ? -40 : 40)).toFixed(1)} ${(next.y - dy * 0.2).toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`
        );

        markers.push({
          x: marginX + (goLeft ? 24 : -24),
          y: loopY - 22,
          type: i % 4 === 0 ? 'heart' : 'star',
        });
      } else if (Math.abs(dy) < 60 && Math.abs(dx) > 40) {
        const arcDir = i % 2 === 0 ? -1 : 1;
        const arcDip = (isMobile ? 28 : 42) * arcDir + organicWave(i, 12);
        const midX = curr.x + dx * 0.5;
        const midY = curr.y + dy * 0.5 + arcDip;
        segments.push(
          `Q ${midX.toFixed(1)} ${midY.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`
        );
      } else {
        const swing = (i % 2 === 0 ? 1 : -1) * (isMobile ? 34 : 58) + organicWave(i, 16);
        const c1x = curr.x + dx * 0.25 + swing;
        const c1y = curr.y + dy * 0.45;
        const c2x = next.x - dx * 0.25 - swing * 0.6;
        const c2y = next.y - dy * 0.35;
        segments.push(
          `C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`
        );
        if (i % 5 === 2) {
          markers.push({
            x: (curr.x + next.x) / 2 + swing * 0.25,
            y: (curr.y + next.y) / 2,
            type: 'dot',
          });
        }
      }

      if (next.sectionGroup !== 'end') {
        anchors.push({ x: next.x, y: next.y });
      }
    }

    const last = points[points.length - 1];
    let xMarkPath = '';
    if (last.sectionGroup === 'end') {
      const s = 14;
      xMarkPath = `M ${(last.x - s).toFixed(1)} ${(last.y - s).toFixed(1)} Q ${(last.x - 1).toFixed(1)} ${(last.y + 1).toFixed(1)}, ${(last.x + s).toFixed(1)} ${(last.y + s).toFixed(1)} M ${(last.x + s).toFixed(1)} ${(last.y - s).toFixed(1)} Q ${(last.x + 1).toFixed(1)} ${(last.y - 1).toFixed(1)}, ${(last.x - s).toFixed(1)} ${(last.y + s).toFixed(1)}`;
    }

    const nextGeometry: TrailGeometry = {
      mainPath: segments.join(' '),
      xMarkPath,
      anchors,
      markers,
      width,
      height,
    };

    setGeometry((prev) => {
      if (
        prev &&
        prev.mainPath === nextGeometry.mainPath &&
        prev.xMarkPath === nextGeometry.xMarkPath &&
        prev.width === nextGeometry.width &&
        prev.height === nextGeometry.height
      ) {
        return prev;
      }
      return nextGeometry;
    });
  }, [containerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let debounceTimer = 0;
    const scheduleCompute = () => {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        requestAnimationFrame(computeTrail);
      }, 180);
    };

    const initTimer = window.setTimeout(() => requestAnimationFrame(computeTrail), 280);

    const resizeObserver = new ResizeObserver(scheduleCompute);
    resizeObserver.observe(container);

    window.addEventListener('resize', scheduleCompute);

    return () => {
      window.clearTimeout(initTimer);
      window.clearTimeout(debounceTimer);
      resizeObserver.disconnect();
      window.removeEventListener('resize', scheduleCompute);
    };
  }, [containerRef, computeTrail]);

  const geometryHeight = geometry?.height ?? 0;

  // Lightweight GPU-only vertical clipPath reveal (no SVG mask/filter re-rasterization during scroll)
  useEffect(() => {
    if (reducedMotion) {
      setRevealProgress(1);
      return;
    }

    let rafId = 0;
    let ticking = false;
    const updateScrollReveal = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(() => {
        ticking = false;
        const container = containerRef.current;
        if (!container) return;
        const docHeight = Math.max(1, container.scrollHeight - window.innerHeight);
        const raw =
          (window.scrollY + window.innerHeight * 0.85) / (docHeight + window.innerHeight * 0.85);
        const clamped = Math.min(1, Math.max(0.24, raw));
        setRevealProgress((prev) => (Math.abs(prev - clamped) < 0.015 ? prev : clamped));
      });
    };

    updateScrollReveal();
    window.addEventListener('scroll', updateScrollReveal, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollReveal);
    };
  }, [containerRef, reducedMotion, geometryHeight]);

  if (!geometry) return null;

  const bottomClipPercent = reducedMotion ? 0 : Math.max(0, (1 - revealProgress) * 100);

  return (
    <div
      ref={overlayRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-[15]"
      style={{
        clipPath: `inset(0 0 ${bottomClipPercent.toFixed(1)}% 0)`,
        transition: reducedMotion ? 'none' : 'clip-path 260ms ease-out',
      }}
      aria-hidden="true"
    >
      <svg
        width={geometry.width}
        height={geometry.height}
        viewBox={`0 0 ${geometry.width} ${geometry.height}`}
        className="w-full h-full block opacity-[0.34]"
      >
        <path
          d={geometry.mainPath}
          fill="none"
          stroke="#8A7665"
          strokeWidth="2.2"
          strokeDasharray="2 7 7 7 3 8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {geometry.anchors.map((a, idx) => (
          <circle key={idx} cx={a.x} cy={a.y} r="3.2" fill="#A65F4F" opacity="0.34" />
        ))}

        {geometry.markers.map((m, idx) => {
          if (m.type === 'heart') {
            return (
              <path
                key={`m-${idx}`}
                d={`M ${m.x} ${m.y + 4} C ${m.x - 6} ${m.y - 2}, ${m.x - 6} ${m.y - 8}, ${m.x} ${m.y - 4} C ${m.x + 6} ${m.y - 8}, ${m.x + 6} ${m.y - 2}, ${m.x} ${m.y + 4} Z`}
                fill="#A65F4F"
                opacity="0.48"
              />
            );
          }
          if (m.type === 'star') {
            return (
              <path
                key={`m-${idx}`}
                d={`M ${m.x} ${m.y - 6} L ${m.x + 1.8} ${m.y - 1.8} L ${m.x + 6} ${m.y} L ${m.x + 1.8} ${m.y + 1.8} L ${m.x} ${m.y + 6} L ${m.x - 1.8} ${m.y + 1.8} L ${m.x - 6} ${m.y} L ${m.x - 1.8} ${m.y - 1.8} Z`}
                fill="#899477"
                opacity="0.5"
              />
            );
          }
          return <circle key={`m-${idx}`} cx={m.x} cy={m.y} r="2.2" fill="#A65F4F" opacity="0.38" />;
        })}

        {geometry.xMarkPath && (
          <path
            d={geometry.xMarkPath}
            fill="none"
            stroke="#6B5647"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.65"
          />
        )}
      </svg>
    </div>
  );
}
