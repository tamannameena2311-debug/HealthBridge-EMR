import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Menu, LogOut, User } from 'lucide-react';

const Navbar = ({ user }) => {
  const { logout } = useAuth();

  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center">
        {/* Mobile menu button could go here */}
        <h2 className="text-xl font-semibold text-slate-800 capitalize md:hidden">HealthBridge</h2>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 text-slate-600">
          <User className="w-5 h-5" />
          <span className="font-medium hidden sm:inline-block">{user?.name}</span>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full capitalize">{user?.role}</span>
        </div>
        <button 
          onClick={logout}
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
