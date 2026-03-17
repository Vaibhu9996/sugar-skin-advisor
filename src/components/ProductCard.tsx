'use client';

import { useState } from 'react';
import type { ProductRecommendation } from '@/data/types';

interface ProductCardProps {
  rec: ProductRecommendation;
}

export default function ProductCard({ rec }: ProductCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { product, reason } = rec;

  return (
    <div className="flex items-start justify-between gap-3 py-3">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h4 className="font-semibold text-sm">{product.name}</h4>
        </div>
        <p className="text-xs text-gray-500 mt-0.5">{product.description}</p>
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-sugar-pink mt-1.5 font-medium cursor-pointer hover:underline"
        >
          {expanded ? 'Hide reason' : 'Why this?'}
        </button>
        {expanded && (
          <p className="text-xs text-gray-600 mt-1 leading-relaxed">{reason}</p>
        )}
      </div>
      <div className="flex flex-col items-end gap-2 shrink-0">
        <span className="text-sm font-bold text-sugar-dark">₹{product.price}</span>
        <a
          href={product.productUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sugar-pink text-white text-[11px] font-semibold hover:bg-sugar-magenta transition-colors"
        >
          Buy
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17l9.2-9.2M7 7h10v10" />
          </svg>
        </a>
      </div>
    </div>
  );
}
