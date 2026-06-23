import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { loginUser, clearError } from '../store/slices/authSlice';
import Button from '../components/common/Button';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();
  const { user, loading, error } = useSelector((s) => s.auth);
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const redirect = new URLSearchParams(search).get('redirect') || '/';

  useEffect(() => {
    if (user) navigate(redirect);
    return () => dispatch(clearError());
  }, [user, navigate, redirect, dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      toast.success(`Welcome back, ${result.payload.name}!`);
    } else {
      toast.error(result.payload);
    }
  };

  return (
    <div className="min-h-screen bg-luxury-white flex">
      {/* Left image panel */}
      <div className="hidden lg:block flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=90"
          alt="Jewellery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-luxury-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-12">
          <div className="font-accent text-4xl tracking-[0.3em] text-luxury-white mb-3">LUXEAURA</div>
          <div className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-400 mb-8">JEWELS</div>
          <div className="gold-divider mb-8" />
          <p className="font-serif text-2xl font-light text-luxury-white/90 leading-relaxed italic">
            "Wear the jewellery you wish to own,<br />not the jewellery you can afford."
          </p>
          <p className="font-sans text-xs tracking-widest uppercase text-gold-400 mt-6">— LuxeAura Philosophy</p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Logo on mobile */}
          <div className="text-center mb-12 lg:hidden">
            <div className="font-accent text-3xl tracking-[0.3em] text-luxury-dark">LUXEAURA</div>
            <div className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-600 mt-1">JEWELS</div>
          </div>

          <div className="mb-10">
            <p className="section-subtitle mb-2">Welcome Back</p>
            <h1 className="font-serif text-4xl text-luxury-dark">Sign In</h1>
            <div className="gold-divider mt-4 ml-0" style={{ margin: '16px 0 0 0' }} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                placeholder="your@email.com"
                className="input-luxury"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray">Password</label>
                <Link to="/forgot-password" className="font-sans text-xs text-gold-600 hover:text-gold-500 transition-colors">Forgot Password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  placeholder="••••••••"
                  className="input-luxury pr-10"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-0 bottom-3 text-luxury-gray hover:text-gold-500 transition-colors">
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <Button type="submit" loading={loading} fullWidth size="lg">
              Sign In <ArrowRight size={14} />
            </Button>
          </form>

          <p className="mt-8 text-center font-sans text-sm text-luxury-gray">
            New to LuxeAura?{' '}
            <Link to="/register" className="text-gold-600 hover:text-gold-500 transition-colors font-medium">
              Create an Account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
