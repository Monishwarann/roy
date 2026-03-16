import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiZap, FiMenu, FiX, FiUser, FiLogOut, FiHome,
  FiSearch, FiActivity, FiShield, FiCpu, FiClock
} from 'react-icons/fi';

const navLinks = [
  { to: '/', label: 'Home', icon: FiHome },
  { to: '/drug-search', label: 'Drug Search', icon: FiSearch },
  { to: '/disease-analyzer', label: 'Disease Analyzer', icon: FiActivity },
  { to: '/toxicity', label: 'Toxicity', icon: FiShield },
  { to: '/drug-prediction', label: 'AI Prediction', icon: FiCpu },
];

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-shadow">
              <FiZap className="text-white text-lg" />
            </div>
            <div>
              <span className="font-bold text-white text-base leading-tight block">DrugAI</span>
              <span className="text-[10px] text-primary-400 font-mono leading-tight block tracking-widest uppercase">Discovery</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${location.pathname === to
                    ? 'text-primary-300 bg-primary-500/10 border border-primary-500/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                <Icon className="text-sm" />
                {label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-xs font-bold text-white">
                    {user?.username?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="font-medium">{user?.username}</span>
                </Link>
                <Link to="/history" className="nav-link flex items-center gap-1.5 text-sm">
                  <FiClock className="text-sm" /> History
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-400 transition-colors">
                  <FiLogOut /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary text-sm py-2 px-4">Login</Link>
                <Link to="/signup" className="btn-primary text-sm py-2 px-4">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-400 hover:text-white transition-colors p-2"
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-dark-800/95 backdrop-blur-xl border-t border-white/10 px-4 py-4 space-y-1">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${location.pathname === to ? 'text-primary-300 bg-primary-500/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <Icon /> {label}
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10 space-y-2">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white">
                  <FiUser /> {user?.username}
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-red-400 w-full text-left">
                  <FiLogOut /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="block btn-secondary text-center py-2.5 text-sm">Login</Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="block btn-primary text-center py-2.5 text-sm">Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
