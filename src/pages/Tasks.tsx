import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Plus, 
  History, 
  AlertCircle, 
  Clock, 
  Trash2, 
  X,
  Loader2,
  Flag,
  MoreVertical,
  Check
} from 'lucide-react';
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot,
  Timestamp,
  updateDoc,
  doc,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

interface Task {
  id: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Completed';
  createdAt: Timestamp;
  userId: string;
  userEmail: string;
}

export function Tasks() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [success, setSuccess] = useState(false);

  const PRIORITIES = [
    { label: t('highPriority'), color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20', value: 'High' },
    { label: 'Medium', color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', value: 'Medium' },
    { label: 'Low', color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', value: 'Low' }
  ];

  const [formData, setFormData] = useState({
    title: '',
    priority: 'Medium' as 'High' | 'Medium' | 'Low'
  });

  useEffect(() => {
    const q = query(
      collection(db, 'tasks'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newTasks = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Task[];
      setTasks(newTasks);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !formData.title.trim()) return;

    setIsLoading(true);
    try {
      await addDoc(collection(db, 'tasks'), {
        title: formData.title,
        priority: formData.priority,
        status: 'Pending',
        createdAt: Timestamp.now(),
        userId: user.uid,
        userEmail: user.email
      });

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setIsAdding(false);
        setFormData({ title: '', priority: 'Medium' });
      }, 1500);
    } catch (error) {
      console.error("Error adding task: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTaskStatus = async (taskId: string, currentStatus: string) => {
    try {
      const taskRef = doc(db, 'tasks', taskId);
      await updateDoc(taskRef, {
        status: currentStatus === 'Pending' ? 'Completed' : 'Pending'
      });
    } catch (error) {
      console.error("Error updating task: ", error);
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      await deleteDoc(doc(db, 'tasks', taskId));
    } catch (error) {
      console.error("Error deleting task: ", error);
    }
  };

  return (
    <div className="container px-6 mx-auto py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2 tracking-tight">
            {t('staffTasks').split(' ')[0]} <span className="gradient-text">{t('staffTasks').split(' ')[1]}</span>
          </h1>
          <p className="text-slate-400">Manage daily canteen operations and assign priorities to staff duties.</p>
        </div>
        
        <button 
          onClick={() => setIsAdding(true)}
          className="btn-primary flex items-center gap-2 self-start"
        >
          <Plus size={20} />
          {t('newTask')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl glass bg-blue-500/5 border-blue-500/10">
            <div className="flex items-center gap-3 text-blue-400 mb-4">
              <Clock size={20} />
              <span className="font-semibold uppercase tracking-wider text-xs">{t('pendingTasks')}</span>
            </div>
            <div className="text-3xl font-bold">
              {tasks.filter(t => t.status === 'Pending').length}
            </div>
          </div>

          <div className="p-6 rounded-3xl glass bg-emerald-500/5 border-emerald-500/10">
            <div className="flex items-center gap-3 text-emerald-400 mb-4">
              <CheckCircle2 size={20} />
              <span className="font-semibold uppercase tracking-wider text-xs">{t('completedToday')}</span>
            </div>
            <div className="text-3xl font-bold">
              {tasks.filter(t => t.status === 'Completed').length}
            </div>
          </div>

          <div className="p-6 rounded-3xl glass bg-red-500/5 border-red-500/10">
            <div className="flex items-center gap-3 text-red-400 mb-4">
              <AlertCircle size={20} />
              <span className="font-semibold uppercase tracking-wider text-xs">{t('highPriority')}</span>
            </div>
            <div className="text-3xl font-bold">
              {tasks.filter(t => t.priority === 'High' && t.status === 'Pending').length}
            </div>
          </div>
        </div>

        {/* Task List */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {tasks.length === 0 ? (
              <div className="p-12 text-center rounded-3xl glass border-dashed border-white/10">
                <p className="text-slate-500">No tasks assigned yet. Create a task to get started.</p>
              </div>
            ) : (
              tasks.map((task) => (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-5 rounded-2xl glass flex items-center justify-between gap-4 group transition-all ${
                    task.status === 'Completed' ? 'opacity-60 grayscale' : ''
                  }`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <button
                      onClick={() => toggleTaskStatus(task.id, task.status)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        task.status === 'Completed' 
                          ? 'bg-emerald-500 border-emerald-500 text-white' 
                          : 'border-white/20 hover:border-blue-400'
                      }`}
                    >
                      {task.status === 'Completed' && <Check size={14} />}
                    </button>
                    
                    <div className="flex-1">
                      <h3 className={`font-medium transition-all ${
                        task.status === 'Completed' ? 'line-through text-slate-500' : 'text-slate-200'
                      }`}>
                        {task.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                          PRIORITIES.find(p => p.value === task.priority)?.bg
                        } ${
                          PRIORITIES.find(p => p.value === task.priority)?.color
                        } ${
                          PRIORITIES.find(p => p.value === task.priority)?.border
                        }`}>
                          {task.priority}
                        </span>
                        <span className="text-[10px] text-slate-500 flex items-center gap-1">
                          <Clock size={10} />
                          {task.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="p-2 rounded-xl hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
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
              className="relative w-full max-w-md p-8 rounded-3xl glass shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <Plus className="text-blue-400" size={24} />
                  New Task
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
                  <h3 className="text-xl font-bold mb-2">Task Created!</h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">Task Title</label>
                    <input
                      type="text"
                      required
                      autoFocus
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all"
                      placeholder="e.g., Clean the storage room"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">Priority Level</label>
                    <div className="grid grid-cols-3 gap-3">
                      {PRIORITIES.map((p) => (
                        <button
                          key={p.value}
                          type="button"
                          onClick={() => setFormData({ ...formData, priority: p.value as any })}
                          className={`py-3 rounded-2xl border transition-all flex flex-col items-center gap-2 ${
                            formData.priority === p.value 
                              ? `${p.bg} ${p.border} ${p.color} scale-105 shadow-lg` 
                              : 'bg-white/5 border-white/10 text-slate-500 hover:bg-white/10'
                          }`}
                        >
                          <Flag size={16} />
                          <span className="text-xs font-bold uppercase tracking-wider">{p.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !formData.title.trim()}
                    className="w-full btn-primary flex items-center justify-center gap-2 h-14"
                  >
                    {isLoading ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <>
                        <Plus size={20} />
                        Create Task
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
