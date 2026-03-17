'use client';

import type { CoverageLevel, FinishType, BudgetRange, PreferenceSelection } from '@/data/types';
import { COVERAGE_INFO, FINISH_INFO, BUDGET_INFO } from '@/lib/constants';
import Button from './Button';

interface PreferencePickerProps {
  selection: PreferenceSelection;
  onUpdate: (field: keyof PreferenceSelection, value: string) => void;
  onConfirm: () => void;
}

function OptionGroup<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: { key: T; label: string }[];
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
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function PreferencePicker({ selection, onUpdate, onConfirm }: PreferencePickerProps) {
  const allFilled = selection.coverage && selection.finish && selection.budget;

  const coverageOptions = (Object.entries(COVERAGE_INFO) as [CoverageLevel, { label: string }][]).map(
    ([key, val]) => ({ key, label: val.label }),
  );
  const finishOptions = (Object.entries(FINISH_INFO) as [FinishType, { label: string }][]).map(
    ([key, val]) => ({ key, label: val.label }),
  );
  const budgetOptions = (Object.entries(BUDGET_INFO) as [BudgetRange, { label: string }][]).map(
    ([key, val]) => ({ key, label: val.label }),
  );

  return (
    <div className="animate-fade-slide-up">
      <h2 className="text-xl font-bold text-center mb-2">Your preferences</h2>
      <p className="text-sm text-gray-500 text-center mb-8">
        Tell us what you like in your makeup
      </p>
      <div className="max-w-sm mx-auto">
        <OptionGroup
          label="Coverage"
          options={coverageOptions}
          selected={selection.coverage}
          onSelect={(val) => onUpdate('coverage', val)}
        />
        <OptionGroup
          label="Finish"
          options={finishOptions}
          selected={selection.finish}
          onSelect={(val) => onUpdate('finish', val)}
        />
        <OptionGroup
          label="Budget per product"
          options={budgetOptions}
          selected={selection.budget}
          onSelect={(val) => onUpdate('budget', val)}
        />
      </div>
      <div className="mt-4 text-center">
        <Button onClick={onConfirm} disabled={!allFilled}>
          See My Routine
        </Button>
      </div>
    </div>
  );
}
