import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'es' | 'fr' | 'hi' | 'te' | 'ta';

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

export const translations: Translations = {
  en: {
    home: 'Home',
    about: 'About',
    predict: 'Predict',
    items: 'Items',
    waste: 'Waste',
    tasks: 'Tasks',
    dashboard: 'Dashboard',
    settings: 'Settings',
    admin: 'Admin',
    contact: 'Contact',
    login: 'Login',
    logout: 'Logout',
    heroTitle: 'Smart Canteen',
    heroSubtitle: 'Demand Predictor',
    heroDescription: 'Optimize your canteen operations with our advanced machine learning algorithms. Predict meal demand, reduce food waste, and save costs with precision.',
    tryPrediction: 'Try Prediction',
    viewDashboard: 'View Dashboard',
    appearance: 'Appearance',
    notifications: 'Notifications',
    language: 'Language',
    account: 'Account',
    saveChanges: 'Save Changes',
    themeMode: 'Theme Mode',
    pushNotifications: 'Push Notifications',
    emailAlerts: 'Email Alerts',
    selectLanguage: 'Select Language',
    staffTasks: 'Staff Tasks',
    newTask: 'New Task',
    pendingTasks: 'Pending Tasks',
    completedToday: 'Completed Today',
    highPriority: 'High Priority',
  },
  es: {
    home: 'Inicio',
    about: 'Acerca de',
    predict: 'Predecir',
    items: 'Artículos',
    waste: 'Residuos',
    tasks: 'Tareas',
    dashboard: 'Tablero',
    settings: 'Ajustes',
    admin: 'Admin',
    contact: 'Contacto',
    login: 'Acceso',
    logout: 'Cerrar sesión',
    heroTitle: 'Cantina Inteligente',
    heroSubtitle: 'Predictor de Demanda',
    heroDescription: 'Optimice las operaciones de su cantina con nuestros algoritmos avanzados de aprendizaje automático. Prediga la demanda de comidas, reduzca el desperdicio de alimentos y ahorre costos con precisión.',
    tryPrediction: 'Probar Predicción',
    viewDashboard: 'Ver Tablero',
    appearance: 'Apariencia',
    notifications: 'Notificaciones',
    language: 'Idioma',
    account: 'Cuenta',
    saveChanges: 'Guardar cambios',
    themeMode: 'Modo de tema',
    pushNotifications: 'Notificaciones push',
    emailAlerts: 'Alertas por correo',
    selectLanguage: 'Seleccionar idioma',
    staffTasks: 'Tareas del personal',
    newTask: 'Nueva tarea',
    pendingTasks: 'Tareas pendientes',
    completedToday: 'Completado hoy',
    highPriority: 'Alta prioridad',
  },
  fr: {
    home: 'Accueil',
    about: 'À propos',
    predict: 'Prédire',
    items: 'Articles',
    waste: 'Déchets',
    tasks: 'Tâches',
    dashboard: 'Tableau de bord',
    settings: 'Paramètres',
    admin: 'Admin',
    contact: 'Contact',
    login: 'Connexion',
    logout: 'Déconnexion',
    heroTitle: 'Cantine Intelligente',
    heroSubtitle: 'Prédicteur de Demande',
    heroDescription: 'Optimisez les opérations de votre cantine grâce à nos algorithmes avancés d\'apprentissage automatique. Prédisez la demande de repas, réduisez le gaspillage alimentaire et économisez des coûts avec précision.',
    tryPrediction: 'Essayer la prédiction',
    viewDashboard: 'Voir le tableau de bord',
    appearance: 'Apparence',
    notifications: 'Notifications',
    language: 'Langue',
    account: 'Compte',
    saveChanges: 'Sauvegarder les modifications',
    themeMode: 'Mode Thème',
    pushNotifications: 'Notifications Push',
    emailAlerts: 'Alertes Email',
    selectLanguage: 'Choisir la langue',
    staffTasks: 'Tâches du personnel',
    newTask: 'Nouvelle tâche',
    pendingTasks: 'Tâches en attente',
    completedToday: 'Terminé aujourd\'hui',
    highPriority: 'Haute priorité',
  },
  hi: {
    home: 'होम',
    about: 'के बारे में',
    predict: 'भविष्यवाणी',
    items: 'आइटम',
    waste: 'अपशिष्ट',
    tasks: 'कार्य',
    dashboard: 'डैशबोर्ड',
    settings: 'सेटिंग्स',
    admin: 'एडमिन',
    contact: 'संपर्क',
    login: 'लॉगिन',
    logout: 'लॉगआउट',
    heroTitle: 'स्मार्ट कैंटीन',
    heroSubtitle: 'डिमांड प्रेडिक्टर',
    heroDescription: 'हमारे उन्नत मशीन लर्निंग एल्गोरिदम के साथ अपने कैंटीन संचालन को अनुकूलित करें। भोजन की मांग की भविष्यवाणी करें, भोजन की बर्बादी को कम करें और सटीकता के साथ लागत बचाएं।',
    tryPrediction: 'भविष्यवाणी का प्रयास करें',
    viewDashboard: 'डैशबोर्ड देखें',
    appearance: 'दिखावट',
    notifications: 'सूचनाएं',
    language: 'भाषा',
    account: 'खाता',
    saveChanges: 'परिवर्तन सहेजें',
    themeMode: 'थीम मोड',
    pushNotifications: 'पुश नोटिफिकेशन',
    emailAlerts: 'ईमेल अलर्ट',
    selectLanguage: 'भाषा चुनें',
    staffTasks: 'कर्मचारी कार्य',
    newTask: 'नया कार्य',
    pendingTasks: 'लंबित कार्य',
    completedToday: 'आज पूरा हुआ',
    highPriority: 'उच्च प्राथमिकता',
  },
  te: {
    home: 'హోమ్',
    about: 'గురించి',
    predict: 'అంచనా',
    items: 'వస్తువులు',
    waste: 'వృధా',
    tasks: 'పనులు',
    dashboard: 'డ్యాష్‌బోర్డ్',
    settings: 'సెట్టింగులు',
    admin: 'అడ్మిన్',
    contact: 'సంప్రదించండి',
    login: 'లాగిన్',
    logout: 'లాగౌట్',
    heroTitle: 'స్మార్ట్ క్యాంటీన్',
    heroSubtitle: 'డిమాండ్ అంచనా వేసేది',
    heroDescription: 'మా అధునాతన మెషిన్ లెర్నింగ్ అల్గారిథమ్‌లతో మీ క్యాంటీన్ కార్యకలాపాలను ఆప్టిమైజ్ చేయండి. భోజన డిమాండ్‌ను అంచనా వేయండి, ఆహార వృధాను తగ్గించండి మరియు ఖర్చులను ఆదా చేయండి.',
    tryPrediction: 'అంచనాను ప్రయత్నించండి',
    viewDashboard: 'డ్యాష్‌బోర్డ్‌ను చూడండి',
    appearance: 'రూపం',
    notifications: 'నోటిఫికేషన్లు',
    language: 'భాష',
    account: 'ఖాతా',
    saveChanges: 'మార్పులను సేవ్ చేయండి',
    themeMode: 'థీమ్ మోడ్',
    pushNotifications: 'పుష్ నోటిఫికేషన్లు',
    emailAlerts: 'ఈమెయిల్ హెచ్చరికలు',
    selectLanguage: 'భాషను ఎంచుకోండి',
    staffTasks: 'సిబ్బంది పనులు',
    newTask: 'కొత్త పని',
    pendingTasks: 'పెండింగ్ పనులు',
    completedToday: 'ఈరోజు పూర్తయినవి',
    highPriority: 'అధిక ప్రాధాన్యత',
  },
  ta: {
    home: 'முகப்பு',
    about: 'பற்றி',
    predict: 'கணிப்பு',
    items: 'உருப்படிகள்',
    waste: 'கழிவு',
    tasks: 'பணிகள்',
    dashboard: 'டாஷ்போர்டு',
    settings: 'அமைப்புகள்',
    admin: 'நிர்வாகம்',
    contact: 'தொடர்பு',
    login: 'உள்நுழை',
    logout: 'வெளியேறு',
    heroTitle: 'ஸ்மார்ட் கேண்டீன்',
    heroSubtitle: 'தேவை கணிப்பான்',
    heroDescription: 'எங்கள் மேம்பட்ட இயந்திர கற்றல் வழிமுறைகளுடன் உங்கள் கேண்டீன் செயல்பாடுகளை மேம்படுத்தவும். உணவுத் தேவையை கணிக்கவும், உணவு வீணாவதைக் குறைக்கவும் மற்றும் செலவுகளைச் சேமிக்கவும்.',
    tryPrediction: 'கணிப்பை முயற்சிக்கவும்',
    viewDashboard: 'டாஷ்போர்டைப் பார்க்கவும்',
    appearance: 'தோற்றம்',
    notifications: 'அறிவிப்புகள்',
    language: 'மொழி',
    account: 'கணக்கு',
    saveChanges: 'மாற்றங்களைச் சேமிக்கவும்',
    themeMode: 'தீம் பயன்முறை',
    pushNotifications: 'புஷ் அறிவிப்புகள்',
    emailAlerts: 'மின்னஞ்சல் எச்சரிக்கைகள்',
    selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    staffTasks: 'பணியாளர் பணிகள்',
    newTask: 'புதிய பணி',
    pendingTasks: 'நிலுவையில் உள்ள பணிகள்',
    completedToday: 'இன்று முடிந்தது',
    highPriority: 'அதிக முன்னுரிமை',
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
