'use client';

import type { SkinConcern } from '@/data/types';
import { CONCERN_INFO } from '@/lib/constants';
import Button from './Button';

const CONCERNS: SkinConcern[] = [
  'acne-pores', 'pigmentation', 'dryness-flaking', 'oiliness-shine',
  'sun-damage', 'dullness', 'fine-lines', 'sensitivity',
];

interface ConcernPickerProps {
  selected: SkinConcern[];
  onToggle: (concern: SkinConcern) => void;
  onConfirm: () => void;
}

export default function ConcernPicker({ selected, onToggle, onConfirm }: ConcernPickerProps) {
  const atMax = selected.length >= 3;

  return (
    <div className="animate-fade-slide-up">
      <h2 className="text-xl font-bold text-center mb-2">Top skin concerns?</h2>
      <p className="text-sm text-gray-500 text-center mb-8">
        Select up to 3 that matter most to you
      </p>
      <div className="flex flex-wrap gap-2.5 justify-center max-w-sm mx-auto">
        {CONCERNS.map((concern) => {
          const info = CONCERN_INFO[concern];
          const isSelected = selected.includes(concern);
          const isLocked = atMax && !isSelected;
          return (
            <button
              key={concern}
              type="button"
              onClick={() => !isLocked && onToggle(concern)}
              className={`
                inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium
                transition-all duration-200
                ${isSelected
                  ? 'bg-sugar-pink text-white'
                  : isLocked
                    ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-sugar-pink cursor-pointer'
                }
              `}
            >
              <span>{info.icon}</span>
              <span>{info.label}</span>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-gray-400 text-center mt-4">
        {selected.length}/3 selected
      </p>
      <div className="mt-6 text-center">
        <Button onClick={onConfirm} disabled={selected.length === 0}>
          Continue
        </Button>
      </div>
    </div>
  );
}
