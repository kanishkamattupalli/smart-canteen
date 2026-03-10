import { useState, ReactNode } from 'react';
import { motion } from 'motion/react';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Moon, 
  Sun, 
  Shield, 
  User, 
  Globe, 
  Smartphone,
  Mail,
  CheckCircle2,
  Info
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage, Language } from '../contexts/LanguageContext';

export function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleToggleNotifications = () => {
    setNotifications(!notifications);
    handleSave();
  };

  const handleToggleEmail = () => {
    setEmailAlerts(!emailAlerts);
    handleSave();
  };

  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'ta', name: 'தமிழ்' },
  ];

  return (
    <div className="container px-6 mx-auto py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2 tracking-tight">
              {t('settings')} <span className="gradient-text">{t('settings')}</span>
            </h1>
            <p className="text-slate-400">Manage your preferences and system configurations.</p>
          </div>
          {saved && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-500 text-sm font-medium"
            >
              <CheckCircle2 size={16} />
              {t('saveChanges')}
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Settings Navigation */}
          <div className="md:col-span-1 space-y-2">
            <SettingsTab icon={<User size={18} />} label={t('account')} active />
            <SettingsTab icon={<Bell size={18} />} label={t('notifications')} />
            <SettingsTab icon={<Globe size={18} />} label={t('language')} />
            <SettingsTab icon={<Shield size={18} />} label="Security" />
          </div>

          {/* Settings Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Theme Section */}
            <section className="p-8 rounded-3xl glass space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                  {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                </div>
                <h3 className="text-xl font-bold">{t('appearance')}</h3>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                <div>
                  <div className="font-medium">{t('themeMode')}</div>
                  <div className="text-sm text-slate-400">Switch between light and dark themes</div>
                </div>
                <button 
                  onClick={toggleTheme}
                  className="relative w-14 h-8 rounded-full bg-slate-800 border border-white/10 p-1 transition-all"
                >
                  <motion.div 
                    animate={{ x: theme === 'dark' ? 24 : 0 }}
                    className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center text-white"
                  >
                    {theme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
                  </motion.div>
                </button>
              </div>
            </section>

            {/* Language Section */}
            <section className="p-8 rounded-3xl glass space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Globe size={20} />
                </div>
                <h3 className="text-xl font-bold">{t('language')}</h3>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">{t('selectLanguage')}</label>
                  <div className="grid grid-cols-2 gap-3">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => setLanguage(lang.code)}
                        className={`px-4 py-3 rounded-2xl border transition-all text-left ${
                          language === lang.code 
                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                            : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Notifications Section */}
            <section className="p-8 rounded-3xl glass space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                  <Bell size={20} />
                </div>
                <h3 className="text-xl font-bold">{t('notifications')}</h3>
              </div>

              <div className="space-y-4">
                <ToggleSetting 
                  icon={<Smartphone size={18} />}
                  label={t('pushNotifications')} 
                  description="Receive instant alerts about demand spikes and waste reports on your device."
                  enabled={notifications}
                  onToggle={handleToggleNotifications}
                />
                <ToggleSetting 
                  icon={<Mail size={18} />}
                  label={t('emailAlerts')} 
                  description="Get weekly summaries and critical system updates delivered to your inbox."
                  enabled={emailAlerts}
                  onToggle={handleToggleEmail}
                />

                {notifications && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex gap-3"
                  >
                    <Info className="text-blue-400 shrink-0" size={18} />
                    <p className="text-xs text-slate-400">
                      Notifications are currently active. You will receive a badge indicator in the navbar when there are new updates.
                    </p>
                  </motion.div>
                )}
              </div>
            </section>

            {/* Account Info */}
            <section className="p-8 rounded-3xl glass space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-violet-500/10 text-violet-400">
                  <User size={20} />
                </div>
                <h3 className="text-xl font-bold">Account Information</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Email Address</label>
                  <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-slate-300">
                    {user?.email}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Display Name</label>
                  <input 
                    type="text" 
                    defaultValue={user?.displayName || 'Canteen Staff'}
                    className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
              </div>
            </section>

            <div className="flex justify-end gap-4">
              <button className="btn-secondary">Reset to Defaults</button>
              <button onClick={handleSave} className="btn-primary">Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsTab({ icon, label, active = false }: { icon: ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
      active ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'text-slate-400 hover:bg-white/5'
    }`}>
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function ToggleSetting({ icon, label, description, enabled, onToggle }: { 
  icon?: ReactNode, label: string, description: string, enabled: boolean, onToggle: () => void 
}) {
  return (
    <div className="group flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300">
      <div className="flex gap-4">
        {icon && (
          <div className={`p-2.5 rounded-xl shrink-0 transition-colors ${
            enabled ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-500/10 text-slate-500'
          }`}>
            {icon}
          </div>
        )}
        <div>
          <div className="font-semibold text-slate-200">{label}</div>
          <div className="text-sm text-slate-400 leading-relaxed max-w-md">{description}</div>
        </div>
      </div>
      <button 
        onClick={onToggle}
        className={`relative w-14 h-7 rounded-full transition-all duration-500 p-1 flex items-center ${
          enabled ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'bg-slate-700'
        }`}
      >
        <motion.div 
          animate={{ x: enabled ? 28 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="w-5 h-5 rounded-full bg-white shadow-md"
        />
      </button>
    </div>
  );
}
