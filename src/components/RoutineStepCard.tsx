'use client';

import type { RoutineStep } from '@/data/types';
import ProductCard from './ProductCard';

interface RoutineStepCardProps {
  step: RoutineStep;
  stepNumber: number;
}

export default function RoutineStepCard({ step, stepNumber }: RoutineStepCardProps) {
  return (
    <div
      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50 animate-fade-slide-up"
      style={{ animationDelay: `${stepNumber * 150}ms` }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-sugar-pink text-white flex items-center justify-center text-xs font-bold shrink-0">
          {stepNumber}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">{step.icon}</span>
          <h3 className="font-bold text-sm">{step.label}</h3>
        </div>
      </div>
      <div className="divide-y divide-gray-50">
        {step.recommendations.map((rec) => (
          <ProductCard key={rec.product.id} rec={rec} />
        ))}
      </div>
    </div>
  );
}
