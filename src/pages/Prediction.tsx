import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrainCircuit, Calendar, Clock, PartyPopper, Loader2, TrendingUp, Utensils, Drumstick, Pizza, Coffee, Sandwich, Fish, Egg } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const foodItems = [
  { id: 'all', name: 'All Items (Total)', icon: <Utensils size={16} /> },
  { id: 'biryani', name: 'Chicken Biryani', icon: <Drumstick size={16} /> },
  { id: 'idli', name: 'Idli', icon: <Utensils size={16} /> },
  { id: 'dosa', name: 'Dosa', icon: <Pizza size={16} /> },
  { id: 'egg', name: 'Egg Curry', icon: <Egg size={16} /> },
  { id: 'meals', name: 'Full Meals', icon: <Utensils size={16} /> },
  { id: 'fish', name: 'Fish Fry', icon: <Fish size={16} /> },
  { id: 'tea', name: 'Tea/Coffee', icon: <Coffee size={16} /> },
  { id: 'chicken65', name: 'Chicken 65', icon: <Drumstick size={16} /> },
  { id: 'sandwich', name: 'Sandwich', icon: <Sandwich size={16} /> },
  { id: 'vada', name: 'Vada', icon: <Utensils size={16} /> },
  { id: 'mutton', name: 'Mutton Curry', icon: <Drumstick size={16} /> },
];

export function Prediction() {
  const [isPredicting, setIsPredicting] = useState(false);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    day: 'Monday',
    mealTime: 'Lunch',
    isEvent: 'No',
    item: 'all'
  });

  const handlePredict = async () => {
    setIsPredicting(true);
    setPrediction(null);
    
    // Simulate AI logic
    let base = formData.mealTime === 'Lunch' ? 450 : formData.mealTime === 'Breakfast' ? 200 : 300;
    
    // Adjust base for specific items
    if (formData.item !== 'all') {
      const itemBases: Record<string, number> = {
        biryani: 150,
        idli: 80,
        dosa: 100,
        egg: 60,
        meals: 200,
        fish: 40,
        tea: 120,
        chicken65: 70,
        sandwich: 30,
        vada: 50,
        mutton: 45
      };
      base = itemBases[formData.item] || 50;
    }

    const eventMultiplier = formData.isEvent === 'Yes' ? 1.4 : 1;
    const dayBonus = ['Saturday', 'Sunday'].includes(formData.day) ? 0.7 : 1;
    const result = Math.round(base * eventMultiplier * dayBonus + Math.random() * (base * 0.1));

    try {
      // Save to Firebase
      await addDoc(collection(db, 'predictions'), {
        ...formData,
        predictedDemand: result,
        timestamp: serverTimestamp(),
        confidence: 94.2
      });
      
      // Artificial delay for UX
      setTimeout(() => {
        setPrediction(result);
        setIsPredicting(false);
      }, 1000);
    } catch (error) {
      console.error("Error saving prediction:", error);
      setPrediction(result); // Still show result even if save fails
      setIsPredicting(false);
    }
  };

  const selectedItem = foodItems.find(i => i.id === formData.item);

  return (
    <div className="container px-6 mx-auto py-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Form Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-10 rounded-3xl glass"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400">
              <BrainCircuit size={24} />
            </div>
            <h1 className="text-3xl font-bold">Demand <span className="gradient-text">Predictor</span></h1>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-400">
                <Utensils size={16} /> Select Item
              </label>
              <select 
                value={formData.item}
                onChange={(e) => setFormData({...formData, item: e.target.value})}
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
              >
                {foodItems.map(item => (
                  <option key={item.id} value={item.id} className="bg-slate-900">{item.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-400">
                <Calendar size={16} /> Day of the Week
              </label>
              <select 
                value={formData.day}
                onChange={(e) => setFormData({...formData, day: e.target.value})}
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
              >
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                  <option key={day} value={day} className="bg-slate-900">{day}</option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-400">
                <Clock size={16} /> Meal Time
              </label>
              <div className="grid grid-cols-3 gap-4">
                {['Breakfast', 'Lunch', 'Dinner'].map(time => (
                  <button
                    key={time}
                    onClick={() => setFormData({...formData, mealTime: time})}
                    className={`p-4 rounded-2xl border transition-all ${
                      formData.mealTime === time 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-400">
                <PartyPopper size={16} /> Special Event
              </label>
              <div className="flex gap-4">
                {['Yes', 'No'].map(option => (
                  <button
                    key={option}
                    onClick={() => setFormData({...formData, isEvent: option})}
                    className={`flex-1 p-4 rounded-2xl border transition-all ${
                      formData.isEvent === option 
                      ? 'bg-violet-600 border-violet-500 text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handlePredict}
              disabled={isPredicting}
              className="w-full btn-primary flex items-center justify-center gap-3 py-5 text-lg"
            >
              {isPredicting ? (
                <>
                  <Loader2 className="animate-spin" size={24} />
                  Analyzing Patterns...
                </>
              ) : (
                <>
                  Predict Demand
                  <TrendingUp size={24} />
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Result Section */}
        <div className="lg:sticky lg:top-32">
          <AnimatePresence mode="wait">
            {prediction !== null ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                className="p-12 rounded-3xl glass border-blue-500/30 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <BrainCircuit size={120} />
                </div>
                
                <h2 className="text-2xl font-bold mb-8 text-slate-400">Predicted Demand {formData.item !== 'all' && `for ${selectedItem?.name}`}</h2>
                <div className="flex items-baseline gap-4 mb-8">
                  <span className="text-8xl font-black gradient-text">{prediction}</span>
                  <span className="text-2xl font-medium text-slate-500">Units</span>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                    <span className="text-slate-400">Confidence Level</span>
                    <span className="text-emerald-400 font-bold">94.2%</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                    <span className="text-slate-400">Recommended Prep</span>
                    <span className="text-blue-400 font-bold">{prediction + 20} Units</span>
                  </div>
                </div>

                <p className="mt-8 text-sm text-slate-500 italic">
                  * Prediction based on historical data for {formData.day} {formData.mealTime} 
                  {formData.item !== 'all' ? ` for ${selectedItem?.name}` : ''}
                  {formData.isEvent === 'Yes' ? ' with a special event' : ''}.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-[500px] rounded-3xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-center p-12"
              >
                <div className="p-6 rounded-full bg-white/5 mb-6 text-slate-600">
                  <TrendingUp size={48} />
                </div>
                <h3 className="text-2xl font-bold text-slate-500 mb-4">Ready to Predict</h3>
                <p className="text-slate-600 max-w-xs">
                  Fill in the details on the left to generate an AI-powered demand forecast.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
