import React from 'react';
import { User, UserRole } from '../types';
import { GraduationCap, LogOut, LayoutDashboard, Settings, User as UserIcon } from 'lucide-react';

interface LayoutProps {
  user: User | null;
  onLogout: () => void;
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ user, onLogout, children, activeTab, onTabChange }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onTabChange('home')}>
            <GraduationCap className="h-8 w-8 text-yellow-300" />
            <span className="text-xl font-bold tracking-tight">MathQuest</span>
          </div>

          {user && (
            <div className="flex items-center space-x-6">
              <nav className="hidden md:flex space-x-4">
                {user.role === UserRole.TEACHER && (
                  <button 
                    onClick={() => onTabChange('dashboard')}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-500'}`}
                  >
                    <LayoutDashboard size={18} />
                    <span>Analytics</span>
                  </button>
                )}
                {user.role === UserRole.ADMIN && (
                   <button 
                   onClick={() => onTabChange('admin')}
                   className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'admin' ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-500'}`}
                 >
                   <Settings size={18} />
                   <span>Admin</span>
                 </button>
                )}
                 {user.role === UserRole.STUDENT && (
                   <button 
                   onClick={() => onTabChange('student-home')}
                   className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'student-home' ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-500'}`}
                 >
                   <UserIcon size={18} />
                   <span>My Hub</span>
                 </button>
                )}
              </nav>

              <div className="flex items-center space-x-3 border-l border-indigo-500 pl-6">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold">{user.name}</p>
                  <p className="text-xs text-indigo-200">{user.role}</p>
                </div>
                <button 
                  onClick={onLogout}
                  className="p-2 rounded-full bg-indigo-700 hover:bg-indigo-800 text-white transition-colors"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-slate-500">
            © 2024 MathQuest. Powered by Gemini AI.
          </p>
        </div>
      </footer>
    </div>
  );
};