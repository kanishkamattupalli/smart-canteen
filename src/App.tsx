import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Prediction } from './pages/Prediction';
import { Dashboard } from './pages/Dashboard';
import { FoodItemPrediction } from './pages/FoodItemPrediction';
import { AdminPanel } from './pages/AdminPanel';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { FoodWaste } from './pages/FoodWaste';
import { Tasks } from './pages/Tasks';
import { Settings } from './pages/Settings';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ProtectedRoute } from './contexts/ProtectedRoute';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="predict" element={<ProtectedRoute><Prediction /></ProtectedRoute>} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="items" element={<ProtectedRoute><FoodItemPrediction /></ProtectedRoute>} />
                <Route path="waste" element={<ProtectedRoute><FoodWaste /></ProtectedRoute>} />
                <Route path="tasks" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
                <Route path="settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                <Route path="admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
                <Route path="contact" element={<Contact />} />
                <Route path="login" element={<Login />} />
              </Route>
            </Routes>
          </Router>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
