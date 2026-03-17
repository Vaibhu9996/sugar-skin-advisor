'use client';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  className?: string;
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  className = '',
}: ButtonProps) {
  const base = 'px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 cursor-pointer';
  const variants = {
    primary: 'bg-sugar-pink text-white hover:bg-sugar-magenta active:scale-95',
    secondary: 'bg-sugar-light-pink text-sugar-pink hover:bg-pink-100 active:scale-95',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${disabled ? 'opacity-40 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
