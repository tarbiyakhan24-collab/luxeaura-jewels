import LoadingSpinner from './LoadingSpinner';

export default function Button({
  children, variant = 'gold', size = 'md', loading = false,
  disabled = false, className = '', type = 'button', onClick, fullWidth = false,
}) {
  const base = 'inline-flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    gold: 'btn-gold',
    outline: 'btn-outline-gold',
    dark: 'btn-dark',
    ghost: 'bg-transparent text-luxury-dark hover:text-gold-500 font-sans text-sm tracking-widest uppercase',
    danger: 'bg-red-600 text-white hover:bg-red-700 font-sans text-sm tracking-widest uppercase',
  };
  const sizes = {
    sm: 'px-5 py-2.5 text-xs',
    md: 'px-8 py-3.5 text-xs',
    lg: 'px-12 py-4 text-sm',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {loading ? <LoadingSpinner size="sm" /> : children}
    </button>
  );
}
