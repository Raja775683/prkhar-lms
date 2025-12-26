import { useNavigate, useLocation } from 'react-router-dom';
import { Home, MessageSquare, Calendar, User } from 'lucide-react';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, path: '/', label: 'Home' },
    { icon: MessageSquare, path: '/messages', label: 'Messages' },
    { icon: Calendar, path: '/events', label: 'Calendar' },
    { icon: User, path: '/profile', label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a]/80 backdrop-blur-xl border-t border-white/5">
      <div className="flex items-center justify-around px-6 py-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`relative flex flex-col items-center gap-1 py-2 px-4 rounded-2xl transition-all duration-300 ${
                isActive ? 'text-white' : 'text-gray-500'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl opacity-20" />
              )}
              <item.icon className={`w-6 h-6 relative transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
              {isActive && (
                <div className="w-1 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-1" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}