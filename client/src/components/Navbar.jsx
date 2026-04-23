import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Layout, LogOut, User, PlusCircle, Search } from 'lucide-react';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary-600">
              <Layout size={24} />
              <span>IdeaIncubator</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-600">
              <Link to="/projects" className="hover:text-primary-600 transition-colors">Browse Projects</Link>
              {userInfo && (
                <>
                  <Link to="/my-projects" className="hover:text-primary-600 transition-colors">My Projects</Link>
                  {userInfo.role === 'admin' && (
                    <Link to="/admin" className="hover:text-primary-600 transition-colors flex items-center gap-1">
                      <Shield size={14} className="text-amber-500" />
                      Admin
                    </Link>
                  )}
                  <Link to="/create-project" className="flex items-center gap-1 hover:text-primary-600 transition-colors">
                    <PlusCircle size={16} />
                    <span>Start Project</span>
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {userInfo ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex flex-col items-end mr-2">
                  <span className="text-sm font-semibold">{userInfo.name}</span>
                  <span className="text-xs text-slate-500 capitalize">{userInfo.role}</span>
                </div>
                <Link to="/profile" className="p-2 text-slate-500 hover:text-primary-600 hover:bg-slate-50 rounded-full transition-all">
                  <User size={20} />
                </Link>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-primary-600">Login</Link>
                <Link to="/signup" className="btn btn-primary text-sm">Join Platform</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
