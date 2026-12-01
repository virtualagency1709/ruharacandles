'use client';

import React from 'react';
import Image from 'next/image';
import { Plus, Clock, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '@/data/seedData';
import { Button } from '@/components/ui/Button';
import { useProductStore, isCategoryComingSoon } from '@/store/productStore';

export default function AdminCategoriesPage() {
  const { categoryComingSoonOverrides, setCategoryComingSoon } = useProductStore();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-deep">Collections &amp; Categories</h1>
          <p className="text-xs text-deep/70">
            Manage your store navigation hierarchy and featured category tiles.
          </p>
        </div>

        <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />}>
          Add Category
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => {
          const comingSoon = isCategoryComingSoon(cat.slug, categoryComingSoonOverrides);
          const preservedCount = PRODUCTS.filter((p) => p.categoryId === cat.id).length;

          return (
            <div
              key={cat.id}
              className="bg-ivory rounded-2xl border border-gold/25 p-4 shadow-warm-sm flex items-center gap-4"
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-cream-200 flex-shrink-0 border border-gold/30">
                <Image
                  src={cat.imageUrl || ''}
                  alt={cat.name}
                  fill
                  unoptimized={Boolean(cat.imageUrl?.endsWith('.svg'))}
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-base font-bold text-deep truncate">{cat.name}</h3>
                <p className="text-[11px] text-deep/60 mt-0.5 line-clamp-1">
                  {cat.slug} • {preservedCount} products preserved
                </p>
                <div className="mt-1 flex items-center gap-2 flex-wrap">
                  {comingSoon ? (
                    <span className="inline-flex items-center gap-1 text-[10px] text-amber-800 bg-amber-100 border border-amber-300/60 px-2 py-0.5 rounded-full font-bold">
                      <Clock className="w-3 h-3" />
                      Coming Soon
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-bold">
                      <CheckCircle2 className="w-3 h-3" />
                      Active on Storefront
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCategoryComingSoon(cat.slug, !comingSoon)}
                title={comingSoon ? 'Reactivate on Storefront' : 'Set Coming Soon'}
                className="px-2.5 py-1.5 rounded-lg border border-gold/35 bg-cream-50 hover:bg-cream-100 text-[11px] font-semibold text-deep transition-colors shrink-0"
              >
                {comingSoon ? 'Reactivate' : 'Set Soon'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
