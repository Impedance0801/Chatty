import Navbar from './components/Navbar';
import { useEffect } from 'react';

import Homepage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import SettingsPage from './pages/SettingsPage'; 
import ProfilePage from './pages/ProfilePage';

import { Routes, Route } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import {Loader} from "lucide-react"
import { Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useThemeStore } from './store/useThemeStore';
 
const App = () => {

  const { authUser , checkAuth , isCheckingAuth } = useAuthStore();
  const {theme} = useThemeStore()

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  console.log({authUser});

  if(isCheckingAuth  && !authUser) return (
    <div className='flex items-center justify-center h-screen'>
      <Loader className = "size-10 animate-spin" />
    </div>
  )

  return (
    <div data-theme={theme} className="min-h-screen bg-base-100 select-none ">

      <Navbar />
      
      <Routes>
        <Route path="/" element={authUser ? <Homepage /> : <Navigate to="/login"/>} />
        <Route path="/login" element={!authUser ?<LoginPage />:<Navigate to="/"/>} />
        <Route path="/signup" element={!authUser ?<SignupPage />:<Navigate to="/"/>} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={authUser ?<ProfilePage />:<Navigate to="/login"/>} />
      </Routes>

      <Toaster/>


    </div>
  );
};

export default App;
