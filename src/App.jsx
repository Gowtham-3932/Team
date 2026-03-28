import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, Outlet } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import CourseDetail from './pages/CourseDetail';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import { api } from './services/api';
import './App.css';

function Header({ isAuthenticated, user, onSignout }) {
  return (
    <header className="app-header">
      <div className="layout-container header-container">
        <Link to="/" className="logo">
          <BookOpen className="logo-icon" />
          <span className="logo-text">Learning<span className="text-secondary">Track</span></span>
        </Link>
        <nav className="main-nav">
          {isAuthenticated ? (
            <>
              <Link to="/" className="nav-link">Dashboard</Link>
              <span className="nav-user">Hi, {user?.name}</span>
              <button type="button" className="nav-link nav-button" onClick={onSignout}>Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/signin" className="nav-link">Sign In</Link>
              <Link to="/signup" className="nav-link">Sign Up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function ProtectedRoute({ isAuthenticated, authLoading }) {
  if (authLoading) return null;
  return isAuthenticated ? <Outlet /> : <Navigate to="/signin" replace />;
}

function GuestRoute({ isAuthenticated, authLoading }) {
  if (authLoading) return null;
  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
}

function App() {
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const syncAuthUser = () => {
      setAuthUser(api.getCurrentUser());
      setAuthLoading(false);
    };

    syncAuthUser();
    window.addEventListener('auth-changed', syncAuthUser);
    return () => {
      window.removeEventListener('auth-changed', syncAuthUser);
    };
  }, []);

  const handleSignout = async () => {
    await api.signout();
    setAuthUser(null);
  };

  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Header isAuthenticated={Boolean(authUser)} user={authUser} onSignout={handleSignout} />
        <main className="main-content">
          <Routes>
            <Route element={<ProtectedRoute isAuthenticated={Boolean(authUser)} authLoading={authLoading} />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/course/:courseId" element={<CourseDetail />} />
            </Route>

            <Route element={<GuestRoute isAuthenticated={Boolean(authUser)} authLoading={authLoading} />}>
              <Route path="/signin" element={<Signin />} />
              <Route path="/signup" element={<Signup />} />
            </Route>

            <Route path="*" element={<Navigate to={authUser ? '/' : '/signin'} replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
