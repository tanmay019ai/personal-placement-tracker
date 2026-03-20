import { Link } from 'react-router-dom';
import { Target, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="w-full h-16 border-b border-cyber-red/30 bg-cyber-bg/90 backdrop-blur-md sticky top-0 z-50 shadow-[0_4px_30px_rgba(255,26,26,0.1)]">
      <div className="max-w-7xl mx-auto px-4 h-full flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <Target className="w-8 h-8 text-cyber-red group-hover:scale-110 transition-transform duration-300" />
          <span className="font-rajdhani text-2xl font-bold tracking-wider uppercase text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
            Tanmay Tracker
          </span>
        </Link>
        
        <div className="flex items-center gap-6">
          {user && (
            <Link to="/plan" className="text-sm font-rajdhani tracking-widest text-gray-400 hover:text-white transition-colors border-b border-transparent hover:border-cyber-red">
              STRATEGIC PLANNER
            </Link>
          )}
          <div className="flex items-center gap-2 text-sm font-rajdhani tracking-widest text-cyber-red border border-cyber-red/50 px-3 py-1 rounded bg-cyber-red/5">
            <span className="w-2 h-2 rounded-full bg-cyber-red animate-pulse"></span>
            {user ? 'SYSTEM ONLINE' : 'DISCONNECTED'}
          </div>
          {user && (
            <>
              <div className="text-gray-400 text-sm hidden md:block">
                OP: {user.name}
              </div>
              <button onClick={logout} className="text-gray-400 hover:text-cyber-red transition-colors">
                <LogOut className="w-6 h-6" />
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
