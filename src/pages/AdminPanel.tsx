import { motion } from 'motion/react';
import { Database, Upload, History, Plus, FileText, Trash2, Edit2, Search, Loader2 } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, limit, getDocs, Timestamp } from 'firebase/firestore';

interface PredictionLog {
  id: string;
  date: string;
  meal: string;
  pred: number;
  actual: number | string;
  status: string;
}

export function AdminPanel() {
  const [logs, setLogs] = useState<PredictionLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const q = query(collection(db, 'predictions'), orderBy('timestamp', 'desc'), limit(10));
        const querySnapshot = await getDocs(q);
        const fetchedLogs: PredictionLog[] = querySnapshot.docs.map(doc => {
          const data = doc.data();
          const ts = data.timestamp as Timestamp;
          return {
            id: doc.id,
            date: ts ? ts.toDate().toLocaleDateString() : 'N/A',
            meal: data.mealTime,
            pred: data.predictedDemand,
            actual: '-', // Actual demand would be filled later by admin
            status: 'Success'
          };
        });
        setLogs(fetchedLogs);
      } catch (error) {
        console.error("Error fetching logs:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLogs();
  }, []);

  return (
    <div className="container px-6 mx-auto py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2 tracking-tight">Admin <span className="gradient-text">Panel</span></h1>
          <p className="text-slate-400">Manage historical data and system configurations.</p>
        </div>
        <div className="flex gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Upload size={18} /> Upload CSV
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={18} /> Add Record
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Stats */}
        <div className="lg:col-span-1 space-y-6">
          <StatBox icon={<Database className="text-blue-400" />} label="Total Records" value={isLoading ? "..." : String(logs.length)} />
          <StatBox icon={<History className="text-violet-400" />} label="Last Sync" value="Just now" />
          <StatBox icon={<FileText className="text-emerald-400" />} label="Datasets" value="12" />
        </div>

        {/* Main Content - Data Table */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 p-8 rounded-3xl glass"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Recent Demand Logs</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Search records..." 
                className="pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p>Loading records from Firebase...</p>
              </div>
            ) : logs.length === 0 ? (
              <div className="text-center py-20 text-slate-500">
                <p>No records found. Try making a prediction first!</p>
              </div>
            ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 text-slate-400 text-sm">
                    <th className="pb-4 font-medium">Date</th>
                    <th className="pb-4 font-medium">Meal</th>
                    <th className="pb-4 font-medium">Predicted</th>
                    <th className="pb-4 font-medium">Actual</th>
                    <th className="pb-4 font-medium">Status</th>
                    <th className="pb-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {logs.map((row) => (
                    <tr key={row.id} className="group hover:bg-white/5 transition-colors">
                      <td className="py-4 text-slate-300">{row.date}</td>
                      <td className="py-4 font-medium">{row.meal}</td>
                      <td className="py-4 text-blue-400">{row.pred}</td>
                      <td className="py-4 text-violet-400">{row.actual}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          row.status === 'Success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-yellow-500/10 text-yellow-400'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"><Edit2 size={16} /></button>
                          <button className="p-2 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          
          <div className="mt-8 flex items-center justify-between text-sm text-slate-500">
            <span>Showing {logs.length} records</span>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">Prev</button>
              <button className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">Next</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function StatBox({ icon, label, value }: { icon: ReactNode, label: string, value: string }) {
  return (
    <div className="p-6 rounded-3xl glass">
      <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
        {icon}
      </div>
      <div className="text-sm text-slate-400 mb-1">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
