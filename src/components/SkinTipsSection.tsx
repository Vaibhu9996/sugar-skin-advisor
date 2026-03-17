'use client';

interface SkinTipsSectionProps {
  tips: string[];
}

export default function SkinTipsSection({ tips }: SkinTipsSectionProps) {
  if (tips.length === 0) return null;

  return (
    <div
      className="bg-sugar-light-pink rounded-2xl p-5 animate-fade-slide-up"
      style={{ animationDelay: '800ms' }}
    >
      <h3 className="font-bold text-sm mb-3 text-sugar-dark">Tips for Your Skin</h3>
      <ul className="space-y-2.5">
        {tips.map((tip, i) => (
          <li key={i} className="flex gap-2 text-xs text-gray-700 leading-relaxed">
            <span className="text-sugar-pink mt-0.5 shrink-0">•</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
