import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { ReactNode } from 'react';

export function Contact() {
  return (
    <div className="container px-6 mx-auto py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass text-blue-400 text-sm font-medium">
            <MessageSquare size={16} />
            <span>Get in Touch</span>
          </div>
          <h1 className="text-5xl font-bold mb-8 tracking-tight">Let's <span className="gradient-text">Connect</span></h1>
          <p className="text-xl text-slate-400 leading-relaxed mb-12">
            Have questions about the Smart Canteen Demand Predictor? 
            Interested in implementing this solution at your institution? 
            Our team is here to help.
          </p>

          <div className="space-y-8">
            <ContactInfo icon={<Mail className="text-blue-400" />} label="Email Us" value="support@smartcanteen.ai" />
            <ContactInfo icon={<Phone className="text-violet-400" />} label="Call Us" value="+1 (555) 123-4567" />
            <ContactInfo icon={<MapPin className="text-emerald-400" />} label="Location" value="Innovation Hub, University Campus" />
          </div>
        </motion.div>

        {/* Form Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-10 rounded-3xl glass"
        >
          <h2 className="text-3xl font-bold mb-8">Send a <span className="gradient-text">Message</span></h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">Subject</label>
              <input 
                type="text" 
                placeholder="How can we help?"
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">Message</label>
              <textarea 
                rows={4}
                placeholder="Tell us more about your inquiry..."
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all resize-none"
              />
            </div>
            <button className="w-full btn-primary flex items-center justify-center gap-3 py-5 text-lg">
              Send Message <Send size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

function ContactInfo({ icon, label, value }: { icon: ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-center gap-6 group">
      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
        {icon}
      </div>
      <div>
        <div className="text-sm text-slate-500 mb-1">{label}</div>
        <div className="text-xl font-bold">{value}</div>
      </div>
    </div>
  );
}
