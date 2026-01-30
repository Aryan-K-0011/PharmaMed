import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Activity, LogOut, LayoutDashboard, Bell, Search, Settings, Check, Shield } from 'lucide-react';
import { Button } from './Button';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

export const Navbar: React.FC = () => {
  const { user, openAuth, logout } = useAuth();
  const { notifications, unreadCount, markAllAsRead, markAsRead } = useNotification();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Features', path: '/features' },
    { label: 'For MRs', path: '/for-mrs' },
    { label: 'For Pharmacies', path: '/for-pharmacies' },
    { label: 'Contact', path: '/contact' },
  ];

  // Modified to check if the current path starts with the link path for Dashboard
  const isActive = (path: string) => {
      if (path === '/') return location.pathname === '/';
      return location.pathname.startsWith(path);
  };

  const handleAction = (action: () => void) => {
    setIsOpen(false);
    action();
  };

  return (
    <nav 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg shadow-blue-900/5 border-b border-slate-100' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
              {/* Premium Logo Icon */}
              <div className="relative w-11 h-11 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/40"></div>
                {/* Glass Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-xl pointer-events-none"></div>
                <div className="absolute inset-[1px] rounded-[10px] border border-white/20 pointer-events-none"></div>
                
                <Activity size={24} className="text-white relative z-10" strokeWidth={2.5} />
              </div>
              
              <div className="flex flex-col justify-center -space-y-1">
                <span className="font-bold text-2xl tracking-tight text-slate-900 group-hover:text-blue-900 transition-colors leading-none">
                  Pharma<span className="text-blue-600">Med</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold ml-0.5 group-hover:text-blue-500 transition-colors">
                  Solutions
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-2">
            {!user && navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Role Based Navigation */}
            {user && (
                <>
                 {user.role === 'Admin' ? (
                     <Link to="/admin" className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${location.pathname.includes('/admin') ? 'text-violet-600 bg-violet-50' : 'text-slate-600 hover:bg-slate-50'}`}>
                         <Shield size={16}/> Admin Panel
                     </Link>
                 ) : (
                    <>
                        <Link to="/dashboard" className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${location.pathname === '/dashboard' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:bg-slate-50'}`}>Dashboard</Link>
                        <Link to="/dashboard/orders" className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${location.pathname.includes('orders') ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:bg-slate-50'}`}>Orders</Link>
                        <Link to="/dashboard/performance" className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${location.pathname.includes('performance') ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:bg-slate-50'}`}>Analytics</Link>
                    </>
                 )}
                </>
            )}
            
            <div className="ml-6 pl-6 border-l border-slate-200 flex items-center gap-3">
              {user ? (
                <div className="flex items-center gap-4 animate-fade-in-up">
                  {/* Notification Bell */}
                  <div className="relative" ref={notifRef}>
                    <button 
                      onClick={() => setShowNotifications(!showNotifications)}
                      className="p-2.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors relative"
                    >
                      <Bell size={20} />
                      {unreadCount > 0 && (
                        <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white animate-pulse"></span>
                      )}
                    </button>

                    {showNotifications && (
                      <div className="absolute right-0 mt-4 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden transform origin-top-right transition-all z-50 ring-1 ring-black ring-opacity-5">
                        <div className="p-4 border-b border-slate-50 bg-slate-50/80 backdrop-blur-sm flex justify-between items-center">
                          <h3 className="font-bold text-slate-900">Notifications</h3>
                          <button onClick={markAllAsRead} className="text-xs text-blue-600 font-bold hover:underline">Mark all read</button>
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                          {notifications.length === 0 ? (
                              <div className="p-8 text-center text-slate-400 text-sm">No new notifications</div>
                          ) : (
                              notifications.map(n => (
                                <div key={n.id} onClick={() => markAsRead(n.id)} className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer flex gap-3 ${!n.read ? 'bg-blue-50/30' : ''}`}>
                                  <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${!n.read ? 'bg-blue-500' : 'bg-transparent'}`}></div>
                                  <div>
                                      <p className={`text-sm ${!n.read ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>{n.title}</p>
                                      <p className="text-xs text-slate-500">{n.message}</p>
                                      <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                                  </div>
                                </div>
                              ))
                          )}
                        </div>
                        <div className="p-3 text-center border-t border-slate-50 bg-slate-50">
                          <Link to={user.role === 'Admin' ? '/admin' : '/dashboard'} onClick={() => setShowNotifications(false)} className="text-xs text-slate-500 hover:text-slate-800 font-bold uppercase tracking-wide">View Activity Log</Link>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className={`h-10 w-10 ${user.role === 'Admin' ? 'bg-gradient-to-r from-violet-600 to-indigo-600' : 'bg-gradient-to-r from-blue-600 to-cyan-500'} rounded-full flex items-center justify-center text-white font-bold border-2 border-white shadow-md cursor-pointer hover:shadow-lg transition-shadow`} title={`${user.name} (${user.role})`}>
                    {user.name[0]}
                  </div>
                  
                  <Button variant="ghost" size="sm" onClick={logout} title="Log Out" className="text-slate-400 hover:text-red-600 hover:bg-red-50">
                    <LogOut size={20} />
                  </Button>
                </div>
              ) : (
                <>
                  <Button variant="ghost" size="sm" onClick={() => openAuth('login')} className="text-slate-600 font-semibold">
                    Log In
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => openAuth('signup')} className="shadow-lg shadow-blue-500/20 rounded-full px-6">
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 absolute w-full shadow-xl animate-fade-in-up z-40">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {!user && navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                  isActive(link.path)
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {user && (
                <>
                    {user.role === 'Admin' ? (
                         <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-xl text-base font-semibold text-violet-600 bg-violet-50">Admin Panel</Link>
                    ) : (
                        <>
                            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-600 hover:bg-slate-50">Dashboard</Link>
                            <Link to="/dashboard/orders" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-600 hover:bg-slate-50">Orders</Link>
                            <Link to="/dashboard/performance" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-600 hover:bg-slate-50">Analytics</Link>
                        </>
                    )}
                </>
            )}
            
            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-3">
              {user ? (
                <>
                    <div className="flex items-center justify-between px-4 bg-slate-50 p-4 rounded-xl">
                        <div className="flex items-center gap-3">
                            <div className={`h-10 w-10 ${user.role === 'Admin' ? 'bg-violet-100 text-violet-700 border-violet-200' : 'bg-blue-100 text-blue-700 border-blue-200'} rounded-full flex items-center justify-center font-bold border`}>
                            {user.name[0]}
                            </div>
                            <div>
                            <p className="font-bold text-slate-900">{user.name}</p>
                            <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => handleAction(logout)}>
                            <LogOut size={18} />
                        </Button>
                    </div>
                </>
              ) : (
                <>
                  <Button variant="outline" className="w-full justify-center py-3 rounded-xl" onClick={() => handleAction(() => openAuth('login'))}>
                    Log In
                  </Button>
                  <Button variant="primary" className="w-full justify-center py-3 rounded-xl shadow-lg" onClick={() => handleAction(() => openAuth('signup'))}>
                    Sign Up Now
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};