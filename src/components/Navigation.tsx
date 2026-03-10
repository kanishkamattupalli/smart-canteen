import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChefHat, LayoutDashboard, BrainCircuit, Info, Mail, Settings as SettingsIcon, Utensils, LogIn, LogOut, User, Trash2, CheckSquare, Shield, Bell } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  const navItems = [
    { name: t('home'), path: '/', icon: ChefHat },
    { name: t('about'), path: '/about', icon: Info },
    { name: t('predict'), path: '/predict', icon: BrainCircuit },
    { name: t('items'), path: '/items', icon: Utensils },
    { name: t('waste'), path: '/waste', icon: Trash2 },
    { name: t('tasks'), path: '/tasks', icon: CheckSquare },
    { name: t('dashboard'), path: '/dashboard', icon: LayoutDashboard },
    { name: t('settings'), path: '/settings', icon: SettingsIcon, hasNotification: true },
    { name: t('admin'), path: '/admin', icon: Shield },
    { name: t('contact'), path: '/contact', icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-1 p-1 rounded-full glass pointer-events-auto"
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <div className="relative">
                <item.icon size={16} />
                {item.hasNotification && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-slate-950" />
                )}
              </div>
              <span className="hidden xl:block">{item.name}</span>
            </Link>
          );
        })}
        
        <div className="w-px h-6 bg-white/10 mx-2" />

        {user ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-blue-400 bg-blue-400/10">
              <User size={16} />
              <span className="hidden lg:block max-w-[100px] truncate">{user.displayName || user.email}</span>
            </div>
            <button
              onClick={() => logout()}
              className="p-2 rounded-full text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all"
              title={t('logout')}
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className={cn(
              "relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
              location.pathname === '/login' ? "text-white" : "text-slate-400 hover:text-slate-200"
            )}
          >
            {location.pathname === '/login' && (
              <motion.div
                layoutId="nav-active"
                className="absolute inset-0 bg-white/10 rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <LogIn size={16} />
            <span className="hidden md:block">{t('login')}</span>
          </Link>
        )}
      </motion.div>
    </nav>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="py-12 mt-20 border-t border-white/5 bg-slate-950/50 backdrop-blur-sm">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-blue-600/20">
                <ChefHat className="text-blue-500" size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">{t('heroTitle')}</span>
            </div>
            <p className="max-w-md text-slate-400">
              {t('heroDescription')}
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">{t('about')}</Link></li>
              <li><Link to="/predict" className="hover:text-blue-400 transition-colors">{t('tryPrediction')}</Link></li>
              <li><Link to="/dashboard" className="hover:text-blue-400 transition-colors">{t('dashboard')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Connect</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">LinkedIn</a></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">{t('contact')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 mt-12 border-t border-white/5 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} {t('heroTitle')} {t('heroSubtitle')}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
