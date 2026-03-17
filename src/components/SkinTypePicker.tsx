'use client';

import type { SkinType } from '@/data/types';
import { SKIN_TYPE_INFO } from '@/lib/constants';

const TYPES: SkinType[] = ['oily', 'dry', 'combination', 'normal'];

interface SkinTypePickerProps {
  selected: SkinType | null;
  onSelect: (type: SkinType) => void;
}

export default function SkinTypePicker({ selected, onSelect }: SkinTypePickerProps) {
  return (
    <div className="animate-fade-slide-up">
      <h2 className="text-xl font-bold text-center mb-2">What&apos;s your skin type?</h2>
      <p className="text-sm text-gray-500 text-center mb-8">
        This helps us pick the right formulas for you
      </p>
      <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
        {TYPES.map((type) => {
          const info = SKIN_TYPE_INFO[type];
          const isSelected = selected === type;
          return (
            <button
              key={type}
              type="button"
              onClick={() => onSelect(type)}
              className={`
                flex flex-col items-center gap-2 p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer text-center
                ${isSelected
                  ? 'border-sugar-pink bg-sugar-light-pink'
                  : 'border-gray-100 bg-white hover:border-gray-200'
                }
              `}
            >
              <span className="text-2xl">{info.icon}</span>
              <span className="font-semibold text-sm">{info.label}</span>
              <span className="text-[10px] text-gray-500 leading-tight">{info.description}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
