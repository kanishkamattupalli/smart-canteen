import { motion } from 'motion/react';
import { Info, Target, Lightbulb, Users, CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <div className="container px-6 mx-auto py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto text-center mb-20"
      >
        <h1 className="text-5xl font-bold mb-6 tracking-tight">About the <span className="gradient-text">Project</span></h1>
        <p className="text-xl text-slate-400 leading-relaxed">
          Smart Canteen Demand Predictor is an innovative AI solution designed to tackle one of the 
          biggest challenges in campus dining: food waste and resource optimization.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="p-10 rounded-3xl glass"
        >
          <div className="w-12 h-12 rounded-2xl bg-red-500/20 flex items-center justify-center mb-6">
            <Target className="text-red-400" size={28} />
          </div>
          <h2 className="text-3xl font-bold mb-6">The Problem</h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-6">
            Canteens often struggle with unpredictable meal demand, leading to significant food waste 
            on some days and shortages on others. This inefficiency results in financial losses 
            and negative environmental impact.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-slate-300">
              <CheckCircle2 className="text-red-400 mt-1 shrink-0" size={18} />
              <span>Over 30% of prepared food is often wasted daily.</span>
            </li>
            <li className="flex items-start gap-3 text-slate-300">
              <CheckCircle2 className="text-red-400 mt-1 shrink-0" size={18} />
              <span>Inaccurate procurement leads to budget overruns.</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="p-10 rounded-3xl glass"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6">
            <Lightbulb className="text-blue-400" size={28} />
          </div>
          <h2 className="text-3xl font-bold mb-6">The Solution</h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-6">
            Our AI-powered predictor uses historical data, event schedules, and temporal patterns 
             to forecast demand with high accuracy. This allows canteen managers to plan 
            better and prepare just the right amount of food.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-slate-300">
              <CheckCircle2 className="text-blue-400 mt-1 shrink-0" size={18} />
              <span>Machine learning models trained on real campus data.</span>
            </li>
            <li className="flex items-start gap-3 text-slate-300">
              <CheckCircle2 className="text-blue-400 mt-1 shrink-0" size={18} />
              <span>Dynamic adjustments based on special events and holidays.</span>
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass text-blue-400 text-sm font-medium">
          <Users size={16} />
          <span>The Team</span>
        </div>
        <h2 className="text-4xl font-bold mb-16">Meet the <span className="gradient-text">Innovators</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <TeamMember name="Alex Johnson" role="Lead AI Engineer" />
          <TeamMember name="Sarah Chen" role="Data Scientist" />
          <TeamMember name="Michael Ross" role="Frontend Developer" />
        </div>
      </motion.section>
    </div>
  );
}

function TeamMember({ name, role }: { name: string, role: string }) {
  return (
    <div className="p-8 rounded-3xl glass glass-hover text-center">
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 mx-auto mb-6 flex items-center justify-center text-3xl font-bold">
        {name.charAt(0)}
      </div>
      <h3 className="text-xl font-bold mb-2">{name}</h3>
      <p className="text-slate-400">{role}</p>
    </div>
  );
}
