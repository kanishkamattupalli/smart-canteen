import { useState, ReactNode } from 'react';
import { motion } from 'motion/react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { 
  TrendingUp, Users, Recycle, CheckCircle2, 
  ArrowUpRight, ArrowDownRight, Calendar
} from 'lucide-react';
const weeklyData = [
  { name: 'Mon', demand: 420, actual: 410 },
  { name: 'Tue', demand: 380, actual: 395 },
  { name: 'Wed', demand: 510, actual: 490 },
  { name: 'Thu', demand: 460, actual: 470 },
  { name: 'Fri', demand: 590, actual: 580 },
  { name: 'Sat', demand: 210, actual: 225 },
  { name: 'Sun', demand: 180, actual: 170 },
];

const dailyData = [
  { name: '08:00', demand: 120, actual: 115 },
  { name: '10:00', demand: 180, actual: 195 },
  { name: '12:00', demand: 450, actual: 430 },
  { name: '14:00', demand: 320, actual: 340 },
  { name: '16:00', demand: 150, actual: 145 },
  { name: '18:00', demand: 280, actual: 295 },
  { name: '20:00', demand: 210, actual: 200 },
];

const mealData = [
  { 
    name: 'Breakfast', 
    value: 250, 
    color: '#3b82f6',
    items: [
      { name: 'Idli Sambar', count: 120, trend: '+5%' },
      { name: 'Poha', count: 80, trend: '-2%' },
      { name: 'Omelette', count: 50, trend: '+12%' }
    ] 
  },
  { 
    name: 'Lunch', 
    value: 550,
    color: '#8b5cf6',
    items: [
      { name: 'Thali', count: 300, trend: '+8%' },
      { name: 'Biryani', count: 150, trend: '+15%' },
      { name: 'Salad Bowl', count: 100, trend: '+2%' }
    ]
  },
  { 
    name: 'Dinner', 
    value: 400,
    color: '#ec4899',
    items: [
      { name: 'Roti Curry', count: 200, trend: '+4%' },
      { name: 'Fried Rice', count: 120, trend: '-5%' },
      { name: 'Soup', count: 80, trend: '+10%' }
    ]
  },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899'];

export function Dashboard() {
  const [viewType, setViewType] = useState<'weekly' | 'daily'>('weekly');
  const [selectedMeal, setSelectedMeal] = useState(mealData[1]); // Default to Lunch

  return (
    <div className="container px-6 mx-auto py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2 tracking-tight">Analytics <span className="gradient-text">Dashboard</span></h1>
          <p className="text-slate-400">Real-time performance metrics and demand insights.</p>
        </div>
        <div className="flex items-center gap-4 p-2 rounded-2xl glass">
          <Calendar className="text-blue-400 ml-2" size={20} />
          <span className="font-medium pr-4">March 2026</span>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <KPICard 
          icon={<Users className="text-blue-400" />}
          label="Total Meals Served"
          value="12,450"
          trend="+12%"
          isPositive={true}
        />
        <KPICard 
          icon={<Recycle className="text-emerald-400" />}
          label="Food Waste Reduced"
          value="32.5%"
          trend="+5.2%"
          isPositive={true}
        />
        <KPICard 
          icon={<CheckCircle2 className="text-violet-400" />}
          label="Prediction Accuracy"
          value="94.8%"
          trend="+1.4%"
          isPositive={true}
        />
        <KPICard 
          icon={<TrendingUp className="text-pink-400" />}
          label="Peak Demand Time"
          value="12:45 PM"
          trend="Stable"
          isPositive={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Weekly/Daily Demand Area Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 p-8 rounded-3xl glass"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-xl font-bold">{viewType === 'weekly' ? 'Weekly' : 'Daily'} Demand Forecast</h3>
              <p className="text-xs text-slate-500 mt-1">
                {viewType === 'weekly' ? 'Demand patterns across the week' : 'Hourly demand distribution for today'}
              </p>
            </div>
            <div className="flex items-center gap-2 p-1 rounded-xl bg-white/5 w-fit">
              <button
                onClick={() => setViewType('weekly')}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  viewType === 'weekly' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                }`}
              >
                Weekly
              </button>
              <button
                onClick={() => setViewType('daily')}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  viewType === 'daily' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                }`}
              >
                Daily
              </button>
            </div>
          </div>
          
          <div className="flex gap-4 text-sm mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-slate-400">Predicted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-violet-500" />
              <span className="text-slate-400">Actual</span>
            </div>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={viewType === 'weekly' ? weeklyData : dailyData}>
                <defs>
                  <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="demand" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorDemand)" />
                <Area type="monotone" dataKey="actual" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Meal Distribution Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-8 rounded-3xl glass flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Meal Distribution</h3>
            <div className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Live Stats
            </div>
          </div>
          
          <div className="h-[240px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mealData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={10}
                  dataKey="value"
                  onMouseEnter={(_, index) => setSelectedMeal(mealData[index])}
                >
                  {mealData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color} 
                      stroke="none"
                      className="cursor-pointer transition-all duration-300 hover:opacity-80"
                    />
                  ))}
                </Pie>
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 border border-white/10 p-3 rounded-xl shadow-2xl">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{payload[0].name}</p>
                          <p className="text-lg font-black text-white">{payload[0].value} Meals</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black tracking-tighter">{selectedMeal.value}</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{selectedMeal.name}</span>
            </div>
          </div>

          <div className="mt-8 space-y-6 flex-grow">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Top Items: {selectedMeal.name}</span>
                <TrendingUp size={14} className="text-emerald-400" />
              </div>
              <div className="space-y-3">
                {selectedMeal.items.map((item) => (
                  <div key={item.name} className="group p-3 rounded-2xl bg-white/5 border border-transparent hover:border-white/10 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-slate-200">{item.name}</span>
                        <span className="text-[10px] text-slate-500">Demand Trend</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-white">{item.count}</div>
                        <div className={`text-[10px] font-bold ${item.trend.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
                          {item.trend}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <div className="grid grid-cols-3 gap-2">
                {mealData.map((meal) => (
                  <button
                    key={meal.name}
                    onClick={() => setSelectedMeal(meal)}
                    className={`flex flex-col items-center p-2 rounded-xl transition-all ${
                      selectedMeal.name === meal.name 
                        ? 'bg-white/10 ring-1 ring-white/20' 
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="w-2 h-2 rounded-full mb-1" style={{ backgroundColor: meal.color }} />
                    <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">{meal.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function KPICard({ icon, label, value, trend, isPositive }: { 
  icon: ReactNode, label: string, value: string, trend: string, isPositive: boolean 
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="p-6 rounded-3xl glass"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 rounded-2xl bg-white/5">
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
          isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
        }`}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trend}
        </div>
      </div>
      <div className="text-sm text-slate-400 mb-1">{label}</div>
      <div className="text-3xl font-black tracking-tight">{value}</div>
    </motion.div>
  );
}
