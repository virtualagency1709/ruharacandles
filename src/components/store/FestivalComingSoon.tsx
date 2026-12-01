'use client';

import React from 'react';
import Link from 'next/link';
import { Flame, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface FestivalComingSoonProps {
  categoryName?: string;
  description?: string;
  compact?: boolean;
  className?: string;
}

export function FestivalComingSoon({
  categoryName = 'Festival Candles',
  description = 'We are thoughtfully curating a radiant new collection of festive soy candles — hand-poured in small batches with pure botanical essences for Diwali, weddings, and sacred celebrations.',
  compact = false,
  className,
}: FestivalComingSoonProps) {
  return (
    <section
      aria-label={`${categoryName} Coming Soon`}
      className={cn(
        'relative overflow-hidden rounded-3xl border border-gold/35 bg-gradient-to-b from-ivory via-cream-50 to-cream-100 shadow-warm-lg text-center',
        compact ? 'px-5 py-8 sm:px-8 sm:py-10' : 'px-6 py-12 sm:px-12 sm:py-16 md:py-20',
        className
      )}
    >
      {/* Subtle warm ambient illumination behind crest */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gold/10 blur-3xl"
      />

      {/* Delicate inner luxury hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[20px] border border-gold/20"
      />

      <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
        {/* Decorative Gold Medallion Emblem */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-gold/60" />
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-cream-100 border border-gold/45 shadow-warm-sm flex items-center justify-center relative">
            <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-primary fill-gold/40" />
            <Sparkles className="w-3 h-3 text-gold absolute -top-0.5 -right-0.5" />
          </div>
          <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        {/* Category Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream-100/90 border border-gold/35 text-[11px] font-semibold tracking-[0.22em] uppercase text-primary shadow-warm-sm">
          <span>{categoryName}</span>
        </div>

        {/* Clear Coming Soon Heading */}
        <div className="space-y-2">
          <h2
            className={cn(
              'font-serif font-bold text-deep tracking-tight',
              compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl md:text-5xl'
            )}
          >
            Coming <em className="gold-gradient-text font-normal italic">Soon</em>
          </h2>
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-deep/55">
            Handcrafted Seasonal Editions • 100% Pure Soy Wax
          </p>
        </div>

        <div className="gold-divider w-32 sm:w-44 mx-auto" />

        {/* Editorial Copy */}
        <p className="text-xs sm:text-sm md:text-base text-deep/75 font-light leading-relaxed max-w-lg mx-auto">
          {description}
        </p>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link href="/collection/all" className="w-full sm:w-auto">
            <Button
              variant="primary"
              size={compact ? 'md' : 'lg'}
              className="w-full sm:w-auto"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Active Collections
            </Button>
          </Link>

          <Link href="/collection/urli-candles" className="w-full sm:w-auto">
            <Button
              variant="secondary"
              size={compact ? 'md' : 'lg'}
              className="w-full sm:w-auto"
            >
              Shop Festive Brass Urlis
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
