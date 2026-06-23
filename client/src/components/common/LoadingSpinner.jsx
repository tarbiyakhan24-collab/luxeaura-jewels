export default function LoadingSpinner({ size = 'md', gold = false }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-10 h-10', lg: 'w-16 h-16' };
  const color = gold ? 'border-gold-500' : 'border-luxury-dark';
  return (
    <div className="flex items-center justify-center">
      <div className={`${sizes[size]} border-2 ${color} border-t-transparent rounded-full animate-spin`} />
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-luxury-white z-50 flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="font-accent text-2xl tracking-[0.3em] text-luxury-dark mb-6">LUXEAURA</div>
        <div className="w-12 h-12 border-2 border-gold-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="mt-4 font-sans text-xs tracking-[0.2em] uppercase text-luxury-gray">Loading...</p>
      </div>
    </div>
  );
}
