import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AgeGate from './components/AgeGate';
import Navbar from './components/Navbar';
import ProfilePage from './pages/ProfilePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import SubscribePage from './pages/SubscribePage';
import SuccessPage from './pages/SuccessPage';
import FeedPage from './pages/FeedPage';
import ChatPage from './pages/ChatPage';
import DashboardPage from './pages/DashboardPage';
import CustomOrderPage from './pages/CustomOrderPage';

export default function App() {
  const [ageConfirmed, setAgeConfirmed] = useState(
    () => sessionStorage.getItem('dm_age') === '1'
  );

  function confirmAge() {
    sessionStorage.setItem('dm_age', '1');
    setAgeConfirmed(true);
  }

  return (
    <AuthProvider>
      {!ageConfirmed && <AgeGate onEnter={confirmAge} />}
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<ProfilePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/subscribe" element={<SubscribePage />} />
          <Route path="/subscribe/success" element={<SuccessPage />} />
          <Route path="/demo-success" element={<SuccessPage />} />
          <Route path="/subscribe/cancel" element={<SubscribePage />} />
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/custom-order" element={<CustomOrderPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
