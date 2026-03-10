import { motion } from 'motion/react';
import { BrainCircuit, ChefHat, LayoutDashboard, Utensils, ArrowRight, ShieldCheck, Zap, Recycle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ReactNode } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export function Home() {
  const { t } = useLanguage();

  return (
    <div className="container px-6 mx-auto">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[80vh] text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10"
        />
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass text-blue-400 text-sm font-medium"
        >
          <BrainCircuit size={16} />
          <span>Next-Gen AI Forecasting</span>
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-tight"
        >
          {t('heroTitle')} <br />
          <span className="gradient-text">{t('heroSubtitle')}</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto text-xl text-slate-400 mb-12"
        >
          {t('heroDescription')}
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <Link to="/predict" className="btn-primary flex items-center gap-2">
            {t('tryPrediction')} <ArrowRight size={18} />
          </Link>
          <Link to="/dashboard" className="btn-secondary flex items-center gap-2">
            {t('viewDashboard')} <LayoutDashboard size={18} />
          </Link>
        </motion.div>

        {/* Floating Icons */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 md:left-40 p-4 rounded-2xl glass hidden md:block"
        >
          <ChefHat className="text-blue-500" size={32} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-40 right-10 md:right-40 p-4 rounded-2xl glass hidden md:block"
        >
          <Utensils className="text-violet-500" size={32} />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Zap className="text-yellow-400" />}
            title="Real-time Analytics"
            description="Get instant insights into meal demand patterns and peak hours."
          />
          <FeatureCard 
            icon={<Recycle className="text-emerald-400" />}
            title="Zero Waste Goal"
            description="Reduce food waste by up to 40% through accurate forecasting."
          />
          <FeatureCard 
            icon={<ShieldCheck className="text-blue-400" />}
            title="Data-Driven Decisions"
            description="Make informed procurement and preparation choices based on historical data."
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="p-8 rounded-3xl glass glass-hover"
    >
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}
