import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import FollowerService from './components/service/FollowerService';
import LoginPage from './components/auth/LoginPage';
import SplashScreen from './components/layout/SplashScreen';
import AdminDashboard from './components/admin/AdminDashboard';

function MainApp() {
  const [showSplash, setShowSplash] = useState(true);
  const { user, loading, logout, isAdmin } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash || loading) {
    return <SplashScreen />;
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 sticky top-0 z-50">
        <h1 className="text-2xl font-logo tracking-normal">
          {isAdmin ? 'InstaBoost Admin' : 'InstaBoost'}
        </h1>
        <button 
          onClick={logout}
          className="text-xs font-semibold text-gray-500 hover:text-red-500"
        >
          Log Out
        </button>
      </header>
      
      <main className="flex-1 pb-20 overflow-y-auto">
        {isAdmin ? <AdminDashboard /> : <FollowerService />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
