import { Bell, Search, User, LogOut } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname.substring(1);
  const title = path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header className="h-16 bg-white border-b border-surface-200 flex items-center justify-between px-6 lg:px-8">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button could go here */}
        <h1 className="text-xl font-semibold text-surface-900 capitalize">
          {title || 'Dashboard'}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-surface-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-9 pr-4 py-2 bg-surface-50 border border-surface-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all w-64"
          />
        </div>

        <button className="relative p-2 text-surface-400 hover:text-surface-600 hover:bg-surface-50 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>

        <button onClick={handleLogout} className="relative p-2 text-surface-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors" title="Logout">
          <LogOut className="w-5 h-5" />
        </button>

        <div className="h-8 w-8 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 border border-brand-200 cursor-pointer">
          <User className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
