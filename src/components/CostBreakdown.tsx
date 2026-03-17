'use client';

import type { RoutineStep } from '@/data/types';

interface CostBreakdownProps {
  steps: RoutineStep[];
  totalCost: number;
}

export default function CostBreakdown({ steps, totalCost }: CostBreakdownProps) {
  const allProducts = steps.flatMap((s) => s.recommendations);

  return (
    <div
      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50 animate-fade-slide-up"
      style={{ animationDelay: `${(steps.length + 1) * 150}ms` }}
    >
      <h3 className="font-bold text-sm mb-3">Routine Cost</h3>
      <div className="space-y-2">
        {allProducts.map((rec) => (
          <div key={rec.product.id} className="flex justify-between text-xs">
            <span className="text-gray-600 truncate mr-2">{rec.product.name}</span>
            <span className="font-medium shrink-0">₹{rec.product.price}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-3 pt-3 border-t border-gray-100">
        <span className="font-bold text-sm">Total</span>
        <span className="font-bold text-sm text-sugar-pink">₹{totalCost.toLocaleString('en-IN')}</span>
      </div>
    </div>
  );
}
