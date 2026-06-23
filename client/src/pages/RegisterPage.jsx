import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, Check } from 'lucide-react';
import { registerUser, clearError } from '../store/slices/authSlice';
import Button from '../components/common/Button';
import toast from 'react-hot-toast';

const passwordRules = [
  { test: (p) => p.length >= 6, text: 'At least 6 characters' },
  { test: (p) => /[A-Z]/.test(p), text: 'One uppercase letter' },
  { test: (p) => /[0-9]/.test(p), text: 'One number' },
];

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading } = useSelector((s) => s.auth);
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', phone: '' });

  useEffect(() => {
    if (user) navigate('/');
    return () => dispatch(clearError());
  }, [user, navigate, dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return toast.error('Passwords do not match');
    const result = await dispatch(registerUser({ name: form.name, email: form.email, password: form.password, phone: form.phone }));
    if (registerUser.fulfilled.match(result)) {
      toast.success(`Welcome to LuxeAura, ${result.payload.name}!`);
    } else {
      toast.error(result.payload);
    }
  };

  return (
    <div className="min-h-screen bg-luxury-white flex">
      {/* Left panel */}
      <div className="hidden lg:block flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=1200&q=90"
          alt="Jewellery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-luxury-black/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-12">
          <div className="font-accent text-4xl tracking-[0.3em] text-luxury-white mb-3">LUXEAURA</div>
          <div className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-400 mb-8">JEWELS</div>
          <div className="gold-divider mb-8" />
          <p className="font-serif text-2xl font-light text-luxury-white/90 leading-relaxed italic">
            "Every piece of jewellery<br />tells a story worth telling."
          </p>
          <div className="mt-12 space-y-3 text-left">
            {['Exclusive member benefits', 'Early access to new collections', 'Personalised recommendations', 'Free birthday gift'].map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-gold-gradient flex items-center justify-center"><Check size={11} className="text-luxury-dark" /></div>
                <span className="font-sans text-xs tracking-wide text-white/80">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-10 lg:hidden">
            <div className="font-accent text-3xl tracking-[0.3em] text-luxury-dark">LUXEAURA</div>
            <div className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-600 mt-1">JEWELS</div>
          </div>

          <div className="mb-10">
            <p className="section-subtitle mb-2">Join Us</p>
            <h1 className="font-serif text-4xl text-luxury-dark">Create Account</h1>
            <div className="gold-divider mt-4 ml-0" style={{ margin: '16px 0 0 0' }} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Full Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Your full name" className="input-luxury" />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Email Address</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required placeholder="your@email.com" className="input-luxury" />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Phone (Optional)</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" className="input-luxury" />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Password</label>
              <div className="relative">
                <input type={showPwd ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required placeholder="••••••••" className="input-luxury pr-10" />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-0 bottom-3 text-luxury-gray hover:text-gold-500 transition-colors">
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {passwordRules.map((rule) => (
                    <span key={rule.text} className={`font-sans text-[10px] flex items-center gap-1 ${rule.test(form.password) ? 'text-green-600' : 'text-luxury-gray/60'}`}>
                      <Check size={10} /> {rule.text}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Confirm Password</label>
              <input type="password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} required placeholder="••••••••" className="input-luxury" />
            </div>

            <Button type="submit" loading={loading} fullWidth size="lg">
              Create Account <ArrowRight size={14} />
            </Button>
          </form>

          <p className="mt-6 text-center font-sans text-xs text-luxury-gray leading-relaxed">
            By creating an account, you agree to our{' '}
            <a href="#" className="text-gold-600 hover:underline">Terms of Service</a> and{' '}
            <a href="#" className="text-gold-600 hover:underline">Privacy Policy</a>
          </p>

          <p className="mt-6 text-center font-sans text-sm text-luxury-gray">
            Already a member?{' '}
            <Link to="/login" className="text-gold-600 hover:text-gold-500 transition-colors font-medium">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
