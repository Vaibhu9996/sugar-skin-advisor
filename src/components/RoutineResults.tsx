'use client';

import type { RoutineResult } from '@/data/types';
import RoutineStepCard from './RoutineStepCard';
import CostBreakdown from './CostBreakdown';
import SkinTipsSection from './SkinTipsSection';
import Button from './Button';

interface RoutineResultsProps {
  result: RoutineResult;
  onStartOver: () => void;
}

export default function RoutineResults({ result, onStartOver }: RoutineResultsProps) {
  return (
    <div>
      <div className="bg-gradient-to-r from-sugar-pink to-sugar-magenta text-white rounded-2xl p-4 mb-6 animate-fade-slide-up">
        <p className="text-sm font-medium">
          Your personalized routine is ready! Each product was chosen based on your skin type, concerns, and preferences.
        </p>
      </div>

      <h2 className="text-xl font-bold text-center mb-5 animate-fade-slide-up">
        Your Skin-Smart Routine
      </h2>

      <div className="flex flex-col gap-4">
        {result.steps.map((step, i) => (
          <RoutineStepCard key={step.category} step={step} stepNumber={i + 1} />
        ))}
      </div>

      <div className="mt-4">
        <CostBreakdown steps={result.steps} totalCost={result.totalCost} />
      </div>

      <div className="mt-4">
        <SkinTipsSection tips={result.skinTips} />
      </div>

      <div className="mt-8 text-center">
        <Button variant="secondary" onClick={onStartOver}>
          Start Over
        </Button>
      </div>

      <p className="text-[10px] text-gray-400 mt-6 text-center">
        Product recommendations are based on general skin type matching. Results may vary — consult a dermatologist for specific skin conditions.
      </p>
    </div>
  );
}
