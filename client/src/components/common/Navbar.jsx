import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Briefcase, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isHome = location.pathname === '/';
  const navBg = scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200' : 'bg-white border-b border-gray-100';

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <div className="bg-primary-800 text-white p-1.5 rounded-lg group-hover:bg-primary-900 transition-colors">
                <Briefcase size={22} />
              </div>
              <span className="font-display font-bold text-xl text-primary-900 tracking-tight">JobBoard</span>
            </Link>
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
              <Link to="/jobs" className="text-gray-600 hover:text-primary-800 inline-flex items-center px-1 pt-1 font-medium transition-colors">
                Find Jobs
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
            {user ? (
              <>
                <Link 
                  to={user.role === 'EMPLOYER' ? '/dashboard/employer' : '/dashboard/candidate'} 
                  className="text-gray-600 hover:text-primary-800 font-medium flex items-center gap-1.5 transition-colors"
                >
                  <User size={18} /> Dashboard
                </Link>
                {user.role === 'EMPLOYER' && (
                  <Link to="/post-job" className="btn-primary ml-2">
                    Post a Job
                  </Link>
                )}
                <button onClick={handleLogout} className="text-gray-500 hover:text-red-600 flex items-center gap-1.5 font-medium ml-4 transition-colors">
                  <LogOut size={18} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-primary-900 font-medium px-3 py-2 rounded-md hover:bg-gray-50 transition-all">
                  Log in
                </Link>
                <Link to="/register" className="btn-primary">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
