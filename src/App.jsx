import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/utils/ProtectedRoute';
import PublicRoute from './components/utils/PublicRoute';
import ProtectedLayout from './components/ProtectedLayout';
import './index.css';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ErrorPage from './pages/ErrorPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import NotificationsPage from './pages/NotificationsPage';
import ChatPage from './pages/ChatPage';
import AdminPage from './pages/AdminPage';
import ZonaProtegida from './components/utils/ZonaProtegida';
import SnowEffect from './components/SnowEffect';


function App() {

  return (
    <>
      <SnowEffect />
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>
            <Route path="/home" element={<ZonaProtegida zona="muro"><HomePage /></ZonaProtegida>} />
            <Route path="/profile" element={<ZonaProtegida zona="perfil"><ProfilePage /></ZonaProtegida>} />
            <Route path="/notifications" element={<ZonaProtegida zona="notificaciones"><NotificationsPage /></ZonaProtegida>} />
            <Route path="/chat" element={<ZonaProtegida zona="chat"><ChatPage /></ZonaProtegida>} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Route>
      
        <Route path="*" element={<ErrorPage />} /> // Cualquier ruta que no esté registrada en las Route llevará a la página de error
      </Routes>
    </>
  );
}

export default App