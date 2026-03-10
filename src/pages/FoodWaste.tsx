import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trash2, 
  Plus, 
  History, 
  AlertTriangle, 
  Calendar, 
  Utensils, 
  Scale, 
  MessageSquare,
  Loader2,
  CheckCircle2,
  X
} from 'lucide-react';
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  limit, 
  onSnapshot,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';

interface WasteLog {
  id: string;
  itemName: string;
  quantity: number;
  unit: string;
  reason: string;
  timestamp: Timestamp;
  userId: string;
  userEmail: string;
}

const FOOD_ITEMS = [
  'Idli', 'Dosa', 'Full Meals', 'Tea/Coffee', 'Sandwich', 'Vada', 'Samosa', 'Rice', 'Curry'
];

const WASTE_REASONS = [
  'Overproduced',
  'Expired',
  'Quality Issue',
  'Spilled/Damaged',
  'Customer Return',
  'Other'
];

export function FoodWaste() {
  const { user } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [logs, setLogs] = useState<WasteLog[]>([]);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    itemName: 'Idli',
    quantity: '',
    unit: 'Units',
    reason: 'Overproduced',
    notes: ''
  });

  useEffect(() => {
    const q = query(
      collection(db, 'waste_logs'),
      orderBy('timestamp', 'desc'),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newLogs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as WasteLog[];
      setLogs(newLogs);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsLoading(true);
    try {
      await addDoc(collection(db, 'waste_logs'), {
        itemName: formData.itemName,
        quantity: Number(formData.quantity),
        unit: formData.unit,
        reason: formData.reason,
        notes: formData.notes,
        timestamp: Timestamp.now(),
        userId: user.uid,
        userEmail: user.email
      });

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setIsAdding(false);
        setFormData({
          itemName: 'Idli',
          quantity: '',
          unit: 'Units',
          reason: 'Overproduced',
          notes: ''
        });
      }, 2000);
    } catch (error) {
      console.error("Error adding waste log: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container px-6 mx-auto py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2 tracking-tight">
            Waste <span className="gradient-text">Tracker</span>
          </h1>
          <p className="text-slate-400">Monitor and record unsold food items to identify patterns and reduce loss.</p>
        </div>
        
        <button 
          onClick={() => setIsAdding(true)}
          className="btn-primary flex items-center gap-2 self-start"
        >
          <Plus size={20} />
          Record Waste
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats Cards */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl glass bg-red-500/5 border-red-500/10">
            <div className="flex items-center gap-3 text-red-400 mb-4">
              <Trash2 size={20} />
              <span className="font-semibold uppercase tracking-wider text-xs">Total Waste (Today)</span>
            </div>
            <div className="text-3xl font-bold">
              {logs.filter(l => l.timestamp.toDate().toDateString() === new Date().toDateString())
                .reduce((acc, curr) => acc + curr.quantity, 0)}
              <span className="text-sm text-slate-500 ml-2 font-normal">Units</span>
            </div>
          </div>

          <div className="p-6 rounded-3xl glass bg-amber-500/5 border-amber-500/10">
            <div className="flex items-center gap-3 text-amber-400 mb-4">
              <AlertTriangle size={20} />
              <span className="font-semibold uppercase tracking-wider text-xs">Top Reason</span>
            </div>
            <div className="text-3xl font-bold">
              {logs.length > 0 ? (
                Object.entries(logs.reduce((acc: any, curr) => {
                  acc[curr.reason] = (acc[curr.reason] || 0) + 1;
                  return acc;
                }, {})).sort((a: any, b: any) => b[1] - a[1])[0][0]
              ) : 'N/A'}
            </div>
          </div>

          <div className="p-6 rounded-3xl glass bg-blue-500/5 border-blue-500/10">
            <div className="flex items-center gap-3 text-blue-400 mb-4">
              <History size={20} />
              <span className="font-semibold uppercase tracking-wider text-xs">Logs Recorded</span>
            </div>
            <div className="text-3xl font-bold">{logs.length}</div>
          </div>
        </div>

        {/* Recent Logs Table */}
        <div className="lg:col-span-3">
          <div className="rounded-3xl glass overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <History className="text-blue-400" size={20} />
                Recent Waste Logs
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white/5 text-slate-400 text-sm uppercase tracking-wider">
                    <th className="px-6 py-4 font-semibold">Date & Time</th>
                    <th className="px-6 py-4 font-semibold">Item</th>
                    <th className="px-6 py-4 font-semibold">Quantity</th>
                    <th className="px-6 py-4 font-semibold">Reason</th>
                    <th className="px-6 py-4 font-semibold">Recorded By</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {logs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                        No waste logs found. Start by recording some waste.
                      </td>
                    </tr>
                  ) : (
                    logs.map((log) => (
                      <tr key={log.id} className="hover:bg-white/5 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="text-sm font-medium">
                              {log.timestamp.toDate().toLocaleDateString()}
                            </span>
                            <span className="text-xs text-slate-500">
                              {log.timestamp.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-semibold text-blue-400">{log.itemName}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="font-bold">{log.quantity}</span>
                            <span className="text-xs text-slate-500">{log.unit}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            log.reason === 'Overproduced' ? 'bg-amber-500/10 text-amber-400' :
                            log.reason === 'Expired' ? 'bg-red-500/10 text-red-400' :
                            'bg-blue-500/10 text-blue-400'
                          }`}>
                            {log.reason}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-slate-400">{log.userEmail}</span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Add Waste Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isLoading && setIsAdding(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg p-8 rounded-3xl glass shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <Trash2 className="text-red-400" size={24} />
                  Record Food Waste
                </h2>
                <button 
                  onClick={() => setIsAdding(false)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {success ? (
                <div className="py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle2 size={40} />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">Log Recorded!</h3>
                  <p className="text-slate-400">The waste log has been successfully saved to the database.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                        <Utensils size={14} /> Food Item
                      </label>
                      <select
                        value={formData.itemName}
                        onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all appearance-none"
                      >
                        {FOOD_ITEMS.map(item => (
                          <option key={item} value={item} className="bg-slate-900">{item}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                        <Scale size={14} /> Quantity
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          required
                          min="0"
                          step="0.1"
                          value={formData.quantity}
                          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all"
                          placeholder="0.0"
                        />
                        <select
                          value={formData.unit}
                          onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                          className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all appearance-none"
                        >
                          <option value="Units" className="bg-slate-900">Units</option>
                          <option value="Portions" className="bg-slate-900">Portions</option>
                          <option value="kg" className="bg-slate-900">kg</option>
                          <option value="Liters" className="bg-slate-900">Liters</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                      <AlertTriangle size={14} /> Reason for Waste
                    </label>
                    <select
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all appearance-none"
                    >
                      {WASTE_REASONS.map(reason => (
                        <option key={reason} value={reason} className="bg-slate-900">{reason}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                      <MessageSquare size={14} /> Additional Notes (Optional)
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all min-h-[100px] resize-none"
                      placeholder="e.g., Power outage caused spoilage..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full btn-primary flex items-center justify-center gap-2 h-14"
                  >
                    {isLoading ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <>
                        <CheckCircle2 size={20} />
                        Save Waste Log
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
