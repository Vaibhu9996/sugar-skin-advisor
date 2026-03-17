'use client';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export default function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-2 justify-center">
      {Array.from({ length: totalSteps }, (_, i) => (
        <div
          key={i}
          className={`
            h-2.5 rounded-full transition-all duration-300
            ${i + 1 === currentStep
              ? 'bg-sugar-pink w-6'
              : i + 1 < currentStep
                ? 'bg-sugar-pink w-2.5'
                : 'bg-gray-200 w-2.5'
            }
          `}
        />
      ))}
    </div>
  );
}
