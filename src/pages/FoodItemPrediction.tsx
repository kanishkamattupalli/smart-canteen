import { motion } from 'motion/react';
import { Utensils, Coffee, Pizza, Sandwich, TrendingUp, Info, Drumstick, Fish, Egg } from 'lucide-react';

const items = [
  { name: 'Chicken Biryani', icon: <Drumstick />, baseDemand: 450, trend: 'up' },
  { name: 'Idli', icon: <Utensils />, baseDemand: 120, trend: 'up' },
  { name: 'Dosa', icon: <Pizza />, baseDemand: 180, trend: 'up' },
  { name: 'Egg Curry', icon: <Egg />, baseDemand: 210, trend: 'stable' },
  { name: 'Full Meals', icon: <Utensils />, baseDemand: 350, trend: 'stable' },
  { name: 'Fish Fry', icon: <Fish />, baseDemand: 160, trend: 'up' },
  { name: 'Tea/Coffee', icon: <Coffee />, baseDemand: 280, trend: 'up' },
  { name: 'Chicken 65', icon: <Drumstick />, baseDemand: 240, trend: 'up' },
  { name: 'Sandwich', icon: <Sandwich />, baseDemand: 90, trend: 'down' },
  { name: 'Vada', icon: <Utensils />, baseDemand: 150, trend: 'stable' },
  { name: 'Mutton Curry', icon: <Drumstick />, baseDemand: 190, trend: 'stable' },
];

export function FoodItemPrediction() {
  return (
    <div className="container px-6 mx-auto py-12">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-4 tracking-tight">Item-Wise <span className="gradient-text">Forecasting</span></h1>
        <p className="text-slate-400">Predict demand for specific menu items to optimize individual ingredient procurement.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl glass glass-hover relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              {item.icon}
            </div>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold">{item.name}</h3>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-slate-400 mb-1">Predicted Demand</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black gradient-text">{item.baseDemand + Math.floor(Math.random() * 30)}</span>
                  <span className="text-slate-500 font-medium">Units</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp size={16} className={item.trend === 'up' ? 'text-emerald-400' : item.trend === 'down' ? 'text-red-400' : 'text-blue-400'} />
                  <span className="text-slate-400 capitalize">{item.trend} Trend</span>
                </div>
                <button className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white transition-colors">
                  <Info size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-20 p-10 rounded-3xl glass bg-gradient-to-br from-blue-600/10 to-violet-600/10 border-blue-500/20 text-center"
      >
        <h3 className="text-2xl font-bold mb-4">Smart Inventory Suggestion</h3>
        <p className="text-slate-400 max-w-2xl mx-auto mb-8">
          Based on the predicted demand for all items, we recommend increasing your rice and 
          vegetable procurement by 15% for the upcoming week due to the scheduled college fest.
        </p>
        <button className="btn-primary">Generate Procurement List</button>
      </motion.div>
    </div>
  );
}
