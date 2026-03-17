'use client';

export default function Header() {
  return (
    <header className="text-center pt-8 pb-4">
      <div className="inline-flex items-center gap-2">
        <span className="text-2xl font-black tracking-tight text-sugar-dark">SUGAR</span>
        <span className="text-[10px] font-semibold tracking-widest text-sugar-pink uppercase">cosmetics</span>
      </div>
      <h1 className="text-lg font-bold mt-3 text-sugar-dark">Skin-Smart Makeup Advisor</h1>
      <p className="text-xs text-gray-500 mt-1">Build your perfect routine in 60 seconds</p>
    </header>
  );
}
