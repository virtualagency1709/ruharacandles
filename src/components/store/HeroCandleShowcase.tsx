'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface HeroCandleShade {
  id: string;
  name: string;
  src: string;
  alt: string;
  swatch: string;
  glowGradient: string;
}

export const HERO_CANDLE_SHADES: readonly HeroCandleShade[] = [
  {
    id: 'ivory-white',
    name: 'Ivory White',
    src: '/images/hero-candles/ivory-white.webp',
    alt: 'Ruhara Sculptural Swirl Soy Candle in Ivory White',
    swatch: '#F4EAD5',
    glowGradient: 'radial-gradient(circle, rgba(232,197,117,0.34) 0%, rgba(216,169,74,0.14) 55%, transparent 78%)',
  },
  {
    id: 'blush-pink',
    name: 'Blush Pink',
    src: '/images/hero-candles/blush-pink.webp',
    alt: 'Ruhara Sculptural Swirl Soy Candle in Blush Pink',
    swatch: '#E5B4AE',
    glowGradient: 'radial-gradient(circle, rgba(233,182,175,0.34) 0%, rgba(216,169,74,0.14) 55%, transparent 78%)',
  },
  {
    id: 'butter-yellow',
    name: 'Butter Yellow',
    src: '/images/hero-candles/butter-yellow.webp',
    alt: 'Ruhara Sculptural Swirl Soy Candle in Butter Yellow',
    swatch: '#F1D48A',
    glowGradient: 'radial-gradient(circle, rgba(241,212,138,0.36) 0%, rgba(216,169,74,0.16) 55%, transparent 78%)',
  },
  {
    id: 'burgundy-red',
    name: 'Burgundy Red',
    src: '/images/hero-candles/burgundy-red.webp',
    alt: 'Ruhara Sculptural Swirl Soy Candle in Burgundy Red',
    swatch: '#7B252E',
    glowGradient: 'radial-gradient(circle, rgba(185,78,84,0.30) 0%, rgba(216,169,74,0.16) 55%, transparent 78%)',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    src: '/images/hero-candles/lavender.webp',
    alt: 'Ruhara Sculptural Swirl Soy Candle in Lavender',
    swatch: '#B6A0BF',
    glowGradient: 'radial-gradient(circle, rgba(182,160,191,0.32) 0%, rgba(216,169,74,0.14) 55%, transparent 78%)',
  },
  {
    id: 'sage-green',
    name: 'Sage Green',
    src: '/images/hero-candles/sage-green.webp',
    alt: 'Ruhara Sculptural Swirl Soy Candle in Sage Green',
    swatch: '#8FA082',
    glowGradient: 'radial-gradient(circle, rgba(143,160,130,0.32) 0%, rgba(216,169,74,0.14) 55%, transparent 78%)',
  },
] as const;

const TRANSITION_INTERVAL_MS = 3600;
const CROSSFADE_DURATION_S = 1.15;
const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeroCandleShowcaseProps {
  className?: string;
}

export function HeroCandleShowcase({ className }: HeroCandleShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [settledIndex, setSettledIndex] = useState(0);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const activeShade = HERO_CANDLE_SHADES[activeIndex];
  const nextIndex = (activeIndex + 1) % HERO_CANDLE_SHADES.length;

  // Track browser tab visibility so animations pause when the tab is inactive
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Pause auto-cycling when the hero arch scrolls out of viewport
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Keep a settled base layer underneath so crossfades never dip opacity or flicker
  useEffect(() => {
    if (shouldReduceMotion) {
      setSettledIndex(activeIndex);
      return;
    }
    const timer = window.setTimeout(() => {
      setSettledIndex(activeIndex);
    }, CROSSFADE_DURATION_S * 1000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, shouldReduceMotion]);

  // Preload & decode the next shade immediately so transitions never flicker
  const [warmedIndices, setWarmedIndices] = useState<Record<number, boolean>>({ 0: true, 1: true });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    setWarmedIndices((prev) =>
      prev[activeIndex] && prev[nextIndex]
        ? prev
        : { ...prev, [activeIndex]: true, [nextIndex]: true }
    );

    const img = new window.Image();
    img.src = HERO_CANDLE_SHADES[nextIndex].src;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  }, [activeIndex, nextIndex]);

  // Automatic color cycle every 3.6 seconds
  useEffect(() => {
    if (shouldReduceMotion || !isTabVisible || !isInView || isHovered) return;

    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CANDLE_SHADES.length);
    }, TRANSITION_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, isTabVisible, isInView, isHovered, activeIndex]);

  const handleSelectShade = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const canAnimateLoop = !shouldReduceMotion && isTabVisible && isInView;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn('relative flex items-center justify-center', className)}
    >
      {/* Soft Ambient Aura behind arch that gently shifts with the active wax shade */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: activeShade.glowGradient,
          scale: canAnimateLoop ? [0.97, 1.03, 0.97] : 1,
          opacity: canAnimateLoop ? [0.72, 0.92, 0.72] : 0.8,
        }}
        transition={{
          background: { duration: 1.4, ease: 'easeInOut' },
          scale: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
          opacity: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute inset-0 max-w-sm max-h-96 mx-auto rounded-full blur-3xl pointer-events-none -z-10"
      />

      {/* Offset Floating Gold Arch Outline */}
      <motion.div
        aria-hidden="true"
        animate={canAnimateLoop ? { rotate: [-1.1, 0.4, -1.1] } : { rotate: -1 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-3 sm:-inset-4 arch-mask border border-gold/40 pointer-events-none -z-10"
      />

      {/* Main Arch-Masked Showcase Container */}
      <div className="relative w-full aspect-[3.6/4.8] overflow-hidden arch-mask border-2 border-gold/40 shadow-warm-lg bg-cream-50 group">
        {/* Shared slow luxury breathing zoom so all 6 layers remain 100% pixel-aligned during crossfades */}
        <motion.div
          animate={canAnimateLoop ? { scale: [1, 1.024, 1] } : { scale: 1 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-full h-full will-change-transform"
        >
          {HERO_CANDLE_SHADES.map((shade, index) => {
            const isActive = index === activeIndex;
            const isSettled = index === settledIndex;
            const zIndex = isActive ? 2 : isSettled ? 1 : 0;
            const shouldRenderVisible = isActive || isSettled;

            return (
              <motion.div
                key={shade.id}
                aria-hidden={!isActive}
                style={{ zIndex }}
                initial={false}
                animate={{
                  opacity: shouldRenderVisible ? 1 : 0,
                  scale: isActive || isSettled ? 1 : 1.01,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.2 }
                    : isActive
                      ? {
                          opacity: { duration: CROSSFADE_DURATION_S, ease: LUXURY_EASE },
                          scale: { duration: 1.4, ease: LUXURY_EASE },
                        }
                      : { duration: 0 }
                }
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <Image
                  src={shade.src}
                  alt={shade.alt}
                  fill
                  unoptimized={true}
                  priority={index === 0}
                  loading={index === 0 || index === activeIndex || warmedIndices[index] ? 'eager' : 'lazy'}
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 448px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Subtle natural warm flame luminescence overlay aligned with the candle flame */}
        <motion.div
          aria-hidden="true"
          animate={
            canAnimateLoop
              ? { opacity: [0.22, 0.42, 0.26, 0.38, 0.22], scale: [0.96, 1.04, 0.99, 1.02, 0.96] }
              : { opacity: 0.28, scale: 1 }
          }
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background:
              'radial-gradient(circle, rgba(255,223,148,0.45) 0%, rgba(232,197,117,0.18) 42%, transparent 72%)',
          }}
          className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-36 sm:h-36 rounded-full mix-blend-screen pointer-events-none z-[3]"
        />

        {/* Ambient warm gradient vignette at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-deep/25 via-transparent to-transparent pointer-events-none z-[4]" />

        {/* Inner Overlay: Preserved Glass Pill Badge + Subtle Wax Shade Swatch Controls */}
        <div className="absolute inset-0 z-10 p-3 sm:p-4 flex items-end justify-between gap-1.5 sm:gap-2">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-deep/80 backdrop-blur-md px-2.5 sm:px-3 py-1.5 rounded-full border border-gold/40 text-cream-50 shadow-warm-sm min-w-0">
            <span
              className="w-2 h-2 rounded-full ring-1 ring-gold/70 shrink-0 transition-colors duration-700"
              style={{ backgroundColor: activeShade.swatch }}
            />
            <span className="font-serif text-[11px] sm:text-[13px] font-semibold tracking-wide whitespace-nowrap">
              Sculptural Swirl Candle
            </span>
            <span className="text-[10px] text-gold font-sans uppercase tracking-wide hidden sm:inline-flex items-center gap-1 shrink-0 whitespace-nowrap">
              <span>•</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeShade.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -3 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  {activeShade.name}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          {/* Minimalist Wax Color Selector Dots */}
          <div
            role="tablist"
            aria-label="Candle wax color showcase"
            className="inline-flex items-center gap-1 sm:gap-1.5 bg-deep/75 backdrop-blur-md px-2 py-1.5 rounded-full border border-gold/35 shadow-warm-sm shrink-0"
          >
            {HERO_CANDLE_SHADES.map((shade, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={shade.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Show ${shade.name} candle`}
                  title={shade.name}
                  onClick={() => handleSelectShade(index)}
                  className={cn(
                    'w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold',
                    isSelected
                      ? 'scale-125 ring-1 ring-gold ring-offset-1 ring-offset-deep'
                      : 'opacity-70 hover:opacity-100 hover:scale-110'
                  )}
                  style={{ backgroundColor: shade.swatch }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
