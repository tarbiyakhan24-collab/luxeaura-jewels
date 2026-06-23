import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Save, Lock, Eye, EyeOff } from 'lucide-react';
import { updateProfile } from '../store/slices/authSlice';
import Button from '../components/common/Button';
import Breadcrumb from '../components/common/Breadcrumb';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((s) => s.auth);
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
  const [passwords, setPasswords] = useState({ current: '', newPwd: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    const result = await dispatch(updateProfile(form));
    if (updateProfile.fulfilled.match(result)) toast.success('Profile updated successfully');
    else toast.error(result.payload);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwords.newPwd !== passwords.confirm) return toast.error('Passwords do not match');
    const result = await dispatch(updateProfile({ password: passwords.newPwd }));
    if (updateProfile.fulfilled.match(result)) {
      toast.success('Password changed successfully');
      setPasswords({ current: '', newPwd: '', confirm: '' });
    } else toast.error(result.payload);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Breadcrumb crumbs={[{ label: 'My Profile' }]} />
        </div>

        <div className="mb-10">
          <p className="section-subtitle mb-2">Account</p>
          <h1 className="section-title">My Profile</h1>
        </div>

        {/* Profile header */}
        <div className="flex items-center gap-6 mb-10 p-6 border border-luxury-gray/10 bg-luxury-cream">
          <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center text-luxury-dark font-serif text-2xl font-semibold">
            {user?.name?.[0]}
          </div>
          <div>
            <h2 className="font-serif text-2xl text-luxury-dark">{user?.name}</h2>
            <p className="font-sans text-sm text-luxury-gray mt-1">{user?.email}</p>
            {user?.role === 'admin' && <span className="badge-gold text-[9px] mt-2 inline-block">Admin</span>}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-luxury-gray/10 mb-8">
          {[['profile', 'Personal Info'], ['security', 'Security']].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`pb-3 px-4 font-sans text-xs tracking-widest uppercase relative transition-colors ${tab === key ? 'text-luxury-dark' : 'text-luxury-gray hover:text-luxury-dark'}`}
            >
              {label}
              {tab === key && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />}
            </button>
          ))}
        </div>

        {tab === 'profile' && (
          <motion.form
            key="profile"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            onSubmit={handleProfileUpdate}
            className="max-w-lg space-y-8"
          >
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 flex items-center gap-2">
                <User size={11} /> Full Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-luxury"
              />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 flex items-center gap-2">
                <Mail size={11} /> Email Address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-luxury"
              />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 flex items-center gap-2">
                <Phone size={11} /> Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 XXXXX XXXXX"
                className="input-luxury"
              />
            </div>
            <Button type="submit" loading={loading}>
              <Save size={14} /> Save Changes
            </Button>
          </motion.form>
        )}

        {tab === 'security' && (
          <motion.form
            key="security"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            onSubmit={handlePasswordChange}
            className="max-w-lg space-y-8"
          >
            {[
              { label: 'New Password', key: 'newPwd' },
              { label: 'Confirm New Password', key: 'confirm' },
            ].map((field) => (
              <div key={field.key}>
                <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 flex items-center gap-2">
                  <Lock size={11} /> {field.label}
                </label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    value={passwords[field.key]}
                    onChange={(e) => setPasswords({ ...passwords, [field.key]: e.target.value })}
                    required
                    placeholder="••••••••"
                    className="input-luxury pr-10"
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-0 bottom-3 text-luxury-gray hover:text-gold-500">
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            ))}
            <Button type="submit" loading={loading}>
              <Lock size={14} /> Update Password
            </Button>
          </motion.form>
        )}
      </div>
    </div>
  );
}
