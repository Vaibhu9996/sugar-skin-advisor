'use client';

import type { Climate, DailyRoutine, SunExposure, LifestyleSelection } from '@/data/types';
import { CLIMATE_INFO, ROUTINE_INFO, SUN_EXPOSURE_INFO } from '@/lib/constants';
import Button from './Button';

interface LifestylePickerProps {
  selection: LifestyleSelection;
  onUpdate: (field: keyof LifestyleSelection, value: string) => void;
  onConfirm: () => void;
}

function OptionGroup<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: { key: T; label: string; icon?: string }[];
  selected: T | null;
  onSelect: (val: T) => void;
}) {
  return (
    <div className="mb-5">
      <p className="text-xs font-semibold text-gray-500 mb-2.5 uppercase tracking-wide">{label}</p>
      <div className="flex gap-2 flex-wrap">
        {options.map((opt) => (
          <button
            key={opt.key}
            type="button"
            onClick={() => onSelect(opt.key)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
              ${selected === opt.key
                ? 'bg-sugar-pink text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-sugar-pink'
              }
            `}
          >
            {opt.icon && <span className="mr-1">{opt.icon}</span>}
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function LifestylePicker({ selection, onUpdate, onConfirm }: LifestylePickerProps) {
  const allFilled = selection.climate && selection.routine && selection.sunExposure;

  const climateOptions = (Object.entries(CLIMATE_INFO) as [Climate, { label: string; icon: string }][]).map(
    ([key, val]) => ({ key, label: val.label, icon: val.icon }),
  );

  const routineOptions = (Object.entries(ROUTINE_INFO) as [DailyRoutine, { label: string }][]).map(
    ([key, val]) => ({ key, label: val.label }),
  );

  const sunOptions = (Object.entries(SUN_EXPOSURE_INFO) as [SunExposure, { label: string }][]).map(
    ([key, val]) => ({ key, label: val.label }),
  );

  return (
    <div className="animate-fade-slide-up">
      <h2 className="text-xl font-bold text-center mb-2">Your lifestyle</h2>
      <p className="text-sm text-gray-500 text-center mb-8">
        Helps us match products to your environment
      </p>
      <div className="max-w-sm mx-auto">
        <OptionGroup
          label="Your climate"
          options={climateOptions}
          selected={selection.climate}
          onSelect={(val) => onUpdate('climate', val)}
        />
        <OptionGroup
          label="Daily routine"
          options={routineOptions}
          selected={selection.routine}
          onSelect={(val) => onUpdate('routine', val)}
        />
        <OptionGroup
          label="Sun exposure"
          options={sunOptions}
          selected={selection.sunExposure}
          onSelect={(val) => onUpdate('sunExposure', val)}
        />
      </div>
      <div className="mt-4 text-center">
        <Button onClick={onConfirm} disabled={!allFilled}>
          Continue
        </Button>
      </div>
    </div>
  );
}
