import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Trash2, Shield } from 'lucide-react';
import axios from 'axios';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

export default function AdminUsers() {
  const { user } = useSelector((s) => s.auth);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = { Authorization: `Bearer ${user.token}` };

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get('/api/users', { headers });
      setUsers(data.users || []);
    } catch { console.error('Failed to fetch users'); }
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  const deactivate = async (id) => {
    if (!confirm('Deactivate this user?')) return;
    try {
      await axios.delete(`/api/users/${id}`, { headers });
      toast.success('User deactivated');
      fetchUsers();
    } catch { toast.error('Failed to deactivate'); }
  };

  if (loading) return <div className="pt-40"><LoadingSpinner size="lg" gold /></div>;

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="section-subtitle mb-2">Admin</p>
          <h1 className="section-title">Manage Users</h1>
        </div>
        <div className="bg-luxury-white shadow-soft overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-luxury-gray/10">
                {['Name', 'Email', 'Phone', 'Role', 'Joined', 'Actions'].map((h) => (
                  <th key={h} className="px-6 py-4 text-left font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <motion.tr
                  key={u._id}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                  className="border-b border-luxury-gray/5 hover:bg-luxury-cream transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gold-gradient rounded-full flex items-center justify-center text-xs font-semibold text-luxury-dark">{u.name?.[0]}</div>
                      <span className="font-sans text-sm text-luxury-dark">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-sans text-sm text-luxury-gray">{u.email}</td>
                  <td className="px-6 py-4 font-sans text-sm text-luxury-gray">{u.phone || '—'}</td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1 font-sans text-xs px-2 py-1 w-fit ${u.role === 'admin' ? 'bg-gold-50 text-gold-700' : 'bg-luxury-cream text-luxury-gray'}`}>
                      {u.role === 'admin' && <Shield size={10} />}
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-sans text-xs text-luxury-gray">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    {u._id !== user._id && u.role !== 'admin' && (
                      <button onClick={() => deactivate(u._id)} className="text-red-400 hover:text-red-600 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
