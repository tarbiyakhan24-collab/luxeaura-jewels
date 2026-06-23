import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, User, Search, Menu, X, ChevronDown, LogOut, Package, Settings } from 'lucide-react';
import { logout } from '../../store/slices/authSlice';
import { selectCartCount } from '../../store/slices/cartSlice';
import { openCart } from '../../store/slices/cartSlice';
import { CATEGORIES } from '../../utils/helpers';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [shopHover, setShopHover] = useState(false);
  const userMenuRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user } = useSelector((s) => s.auth);
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector((s) => s.wishlist.items.length);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?keyword=${searchQuery}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setUserMenuOpen(false);
    navigate('/');
  };

  const navBg = scrolled || !isHome
    ? 'bg-luxury-white/95 backdrop-blur-md shadow-soft border-b border-luxury-gray/10'
    : 'bg-transparent';

  const textColor = scrolled || !isHome ? 'text-luxury-dark' : 'text-luxury-white';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${navBg}`}>
        {/* Top announcement bar */}
        <div className={`text-center py-2 text-xs font-sans tracking-[0.2em] uppercase transition-all duration-500 ${scrolled || !isHome ? 'bg-luxury-dark text-gold-400' : 'bg-black/30 text-gold-300'}`}>
          Complimentary Shipping on Orders Over ₹50,000 &nbsp;·&nbsp; Certified Authenticity
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Left nav links */}
            <div className="hidden lg:flex items-center gap-8">
              <Link to="/shop" className={`nav-link ${textColor}`} onMouseEnter={() => setShopHover(true)} onMouseLeave={() => setShopHover(false)}>
                <span className="flex items-center gap-1">Shop <ChevronDown size={12} className={`transition-transform ${shopHover ? 'rotate-180' : ''}`} /></span>
              </Link>
              <Link to="/shop/Rings" className={`nav-link ${textColor}`}>Collections</Link>
              <Link to="/about" className={`nav-link ${textColor}`}>Our Story</Link>
            </div>

            {/* Logo */}
            <Link to="/" className="flex flex-col items-center">
              <span className={`font-accent text-2xl tracking-[0.3em] transition-colors duration-500 ${scrolled || !isHome ? 'text-luxury-dark' : 'text-luxury-white'}`}>
                LUXEAURA
              </span>
              <span className={`font-sans text-[9px] tracking-[0.5em] uppercase mt-0.5 transition-colors duration-500 ${scrolled || !isHome ? 'text-gold-600' : 'text-gold-300'}`}>
                JEWELS
              </span>
            </Link>

            {/* Right icons */}
            <div className="flex items-center gap-5">
              {/* Search */}
              <button onClick={() => setSearchOpen(true)} className={`${textColor} hover:text-gold-500 transition-colors hidden sm:block`} aria-label="Search">
                <Search size={19} />
              </button>

              {/* Wishlist */}
              <Link to={user ? '/wishlist' : '/login'} className={`relative ${textColor} hover:text-gold-500 transition-colors hidden sm:block`} aria-label="Wishlist">
                <Heart size={19} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold-gradient text-luxury-dark text-[9px] font-bold rounded-full flex items-center justify-center">{wishlistCount}</span>
                )}
              </Link>

              {/* Cart */}
              <button onClick={() => dispatch(openCart())} className={`relative ${textColor} hover:text-gold-500 transition-colors`} aria-label="Cart">
                <ShoppingBag size={19} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold-gradient text-luxury-dark text-[9px] font-bold rounded-full flex items-center justify-center">{cartCount}</span>
                )}
              </button>

              {/* User */}
              {user ? (
                <div className="relative hidden sm:block" ref={userMenuRef}>
                  <button onClick={() => setUserMenuOpen(!userMenuOpen)} className={`flex items-center gap-1.5 ${textColor} hover:text-gold-500 transition-colors`} aria-label="Account">
                    <User size={19} />
                    <ChevronDown size={12} className={`transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-3 w-52 bg-luxury-white shadow-luxury border border-luxury-gray/10 z-50"
                      >
                        <div className="px-4 py-3 border-b border-luxury-gray/10">
                          <p className="font-serif text-sm text-luxury-dark">{user.name}</p>
                          <p className="font-sans text-xs text-luxury-gray mt-0.5">{user.email}</p>
                        </div>
                        <Link to="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 font-sans text-xs tracking-widest uppercase text-luxury-dark hover:text-gold-500 hover:bg-luxury-cream transition-colors">
                          <Settings size={14} /> My Profile
                        </Link>
                        <Link to="/orders" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 font-sans text-xs tracking-widest uppercase text-luxury-dark hover:text-gold-500 hover:bg-luxury-cream transition-colors">
                          <Package size={14} /> My Orders
                        </Link>
                        {user.role === 'admin' && (
                          <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 font-sans text-xs tracking-widest uppercase text-gold-600 hover:text-gold-500 hover:bg-luxury-cream transition-colors border-t border-luxury-gray/10">
                            <Settings size={14} /> Admin Panel
                          </Link>
                        )}
                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 font-sans text-xs tracking-widest uppercase text-red-500 hover:bg-red-50 transition-colors border-t border-luxury-gray/10">
                          <LogOut size={14} /> Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link to="/login" className={`hidden sm:block ${textColor} hover:text-gold-500 transition-colors`} aria-label="Login">
                  <User size={19} />
                </Link>
              )}

              {/* Mobile menu toggle */}
              <button className={`lg:hidden ${textColor} hover:text-gold-500 transition-colors`} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Shop mega-menu */}
        <AnimatePresence>
          {shopHover && (
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 bg-luxury-white shadow-luxury border-t border-luxury-gray/10 z-30"
              onMouseEnter={() => setShopHover(true)} onMouseLeave={() => setShopHover(false)}
            >
              <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-4 gap-8">
                <div>
                  <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-4">Collections</p>
                  <ul className="space-y-3">
                    {CATEGORIES.map((cat) => (
                      <li key={cat}>
                        <Link to={`/shop/${cat}`} className="font-serif text-lg text-luxury-dark hover:text-gold-500 transition-colors">{cat}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-4">Highlights</p>
                  <ul className="space-y-3">
                    {['New Arrivals', 'Best Sellers', 'Featured', 'Sale'].map((item) => (
                      <li key={item}>
                        <Link to={`/shop?${item.toLowerCase().replace(' ', '')}`} className="font-serif text-lg text-luxury-dark hover:text-gold-500 transition-colors">{item}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-span-2">
                  <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600" alt="Collection" className="w-full h-48 object-cover" />
                  <p className="font-serif text-sm text-luxury-gray mt-2">The Eternal Collection — 2024</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 w-80 bg-luxury-white z-50 shadow-luxury overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-10">
                <span className="font-accent text-xl tracking-[0.3em] text-luxury-dark">LUXEAURA</span>
                <button onClick={() => setMobileOpen(false)}><X size={22} /></button>
              </div>
              <nav className="space-y-1">
                {[
                  { to: '/shop', label: 'Shop All' },
                  ...CATEGORIES.map((c) => ({ to: `/shop/${c}`, label: c })),
                  { to: '/about', label: 'Our Story' },
                  { to: '/contact', label: 'Contact' },
                ].map((link) => (
                  <Link key={link.to} to={link.to} className="block py-3 px-2 border-b border-luxury-gray/10 font-sans text-sm tracking-widest uppercase text-luxury-dark hover:text-gold-500 transition-colors">
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 space-y-3">
                {user ? (
                  <>
                    <Link to="/profile" className="block btn-outline-gold px-6 py-3 text-center text-xs tracking-widest uppercase">My Account</Link>
                    <button onClick={handleLogout} className="w-full btn-dark px-6 py-3 text-xs tracking-widest uppercase">Sign Out</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="block btn-gold px-6 py-3 text-center text-xs tracking-widest uppercase">Sign In</Link>
                    <Link to="/register" className="block btn-outline-gold px-6 py-3 text-center text-xs tracking-widest uppercase">Create Account</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-luxury-black/80 backdrop-blur-md z-50 flex items-center justify-center px-4"
          >
            <button onClick={() => setSearchOpen(false)} className="absolute top-6 right-6 text-white hover:text-gold-400 transition-colors">
              <X size={28} />
            </button>
            <div className="w-full max-w-2xl">
              <p className="text-center font-sans text-xs tracking-[0.3em] uppercase text-gold-400 mb-8">Search Our Collection</p>
              <form onSubmit={handleSearch} className="relative">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for rings, necklaces, diamonds..."
                  className="w-full bg-transparent border-b-2 border-white/30 focus:border-gold-400 py-4 pr-12 text-white text-xl font-serif placeholder-white/40 outline-none transition-colors"
                />
                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:text-gold-400 transition-colors">
                  <Search size={22} />
                </button>
              </form>
              <div className="mt-8 flex flex-wrap gap-3 justify-center">
                {CATEGORIES.map((cat) => (
                  <button key={cat} onClick={() => { navigate(`/shop/${cat}`); setSearchOpen(false); }}
                    className="px-4 py-2 border border-white/20 text-white/70 hover:border-gold-400 hover:text-gold-400 font-sans text-xs tracking-widest uppercase transition-colors">
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
