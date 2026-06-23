import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-luxury-dark text-luxury-light">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div className="mb-6">
              <div className="font-accent text-3xl tracking-[0.3em] text-luxury-white">LUXEAURA</div>
              <div className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-500 mt-1">JEWELS</div>
            </div>
            <p className="font-sans text-sm text-luxury-light/60 leading-relaxed mb-6">
              Crafting timeless jewellery pieces that celebrate life's most precious moments. Every piece tells a story of excellence and artistry.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 border border-luxury-light/20 flex items-center justify-center hover:border-gold-400 hover:text-gold-400 transition-all duration-300 group">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-6">Collections</h4>
            <ul className="space-y-3">
              {['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Pendants', 'Watches', 'Jewellery Sets'].map((item) => (
                <li key={item}>
                  <Link to={`/shop/${item.replace(' ', '+')}`} className="font-sans text-sm text-luxury-light/60 hover:text-gold-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-6">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'Our Story', to: '/about' },
                { label: 'Craftsmanship', to: '/about' },
                { label: 'Sustainability', to: '/about' },
                { label: 'Careers', to: '/contact' },
                { label: 'Press', to: '/contact' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="font-sans text-sm text-luxury-light/60 hover:text-gold-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="font-sans text-sm text-luxury-light/60">14 Jewellers Row, Zaveri Bazaar,<br />Mumbai, Maharashtra 400002</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-gold-400 flex-shrink-0" />
                <a href="tel:+912212345678" className="font-sans text-sm text-luxury-light/60 hover:text-gold-400 transition-colors">+91 22 1234 5678</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-gold-400 flex-shrink-0" />
                <a href="mailto:hello@luxeaurajewels.com" className="font-sans text-sm text-luxury-light/60 hover:text-gold-400 transition-colors">hello@luxeaurajewels.com</a>
              </li>
            </ul>
            <div className="mt-6 p-4 border border-luxury-light/10">
              <p className="font-sans text-xs tracking-widest uppercase text-gold-400 mb-1">Store Hours</p>
              <p className="font-sans text-sm text-luxury-light/60">Mon – Sat: 10am – 8pm</p>
              <p className="font-sans text-sm text-luxury-light/60">Sunday: 11am – 6pm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-luxury-light/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-luxury-light/40 tracking-widest">
            © {new Date().getFullYear()} LuxeAura Jewels. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Shipping Policy', 'Returns'].map((item) => (
              <a key={item} href="#" className="font-sans text-xs text-luxury-light/40 hover:text-gold-400 transition-colors tracking-wide">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
