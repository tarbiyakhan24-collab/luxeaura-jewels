import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ crumbs = [] }) {
  return (
    <nav className="flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-luxury-gray">
      <Link to="/" className="hover:text-gold-500 transition-colors">Home</Link>
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-2">
          <ChevronRight size={12} />
          {crumb.href ? (
            <Link to={crumb.href} className="hover:text-gold-500 transition-colors">{crumb.label}</Link>
          ) : (
            <span className="text-luxury-dark">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
