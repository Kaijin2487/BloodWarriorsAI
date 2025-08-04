import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Heart, 
  Shield, 
  User, 
  Building, 
  Menu, 
  X, 
  LogOut, 
  Home,
  Calendar,
  Activity,
  MessageCircle,
  Users,
  Droplets,
  FileText,
  Settings
} from 'lucide-react';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'patient':
        return <Heart className="w-5 h-5" />;
      case 'donor':
        return <Shield className="w-5 h-5" />;
      case 'doctor':
        return <User className="w-5 h-5" />;
      case 'hospital':
        return <Building className="w-5 h-5" />;
      default:
        return <User className="w-5 h-5" />;
    }
  };

  const getNavigationItems = () => {
    if (!currentUser) return [];

    switch (currentUser.role) {
      case 'patient':
        return [
          { name: 'Dashboard', href: '/patient/dashboard', icon: Home },
          { name: 'Transfusion Schedule', href: '/patient/schedule', icon: Calendar },
          { name: 'Health Stats', href: '/patient/health', icon: Activity },
          { name: 'Transfusion History', href: '/patient/history', icon: FileText },
          { name: 'Community Forum', href: '/patient/community', icon: Users },
          { name: 'Chatbot', href: '/patient/chatbot', icon: MessageCircle }
        ];
      case 'donor':
        return [
          { name: 'Dashboard', href: '/donor/dashboard', icon: Home },
          { name: 'Donation History', href: '/donor/history', icon: FileText },
          { name: 'Blood Requests', href: '/donor/requests', icon: Droplets },
          { name: 'Rewards', href: '/donor/rewards', icon: Shield },
          { name: 'Community Forum', href: '/donor/community', icon: Users },
          { name: 'Chatbot', href: '/donor/chatbot', icon: MessageCircle }
        ];
      case 'doctor':
        return [
          { name: 'Dashboard', href: '/doctor/dashboard', icon: Home },
          { name: 'My Patients', href: '/doctor/patients', icon: Users },
          { name: 'Community Queries', href: '/doctor/queries', icon: MessageCircle },
          { name: 'Transfusion Notes', href: '/doctor/notes', icon: FileText }
        ];
      case 'hospital':
        return [
          { name: 'Dashboard', href: '/hospital/dashboard', icon: Home },
          { name: 'Blood Inventory', href: '/hospital/inventory', icon: Droplets },
          { name: 'Requests', href: '/hospital/requests', icon: FileText },
          { name: 'Donor Activity', href: '/hospital/donors', icon: Users }
        ];
      default:
        return [];
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex w-64 flex-col bg-white">
          <div className="flex h-16 items-center justify-between px-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                {getRoleIcon(currentUser?.role)}
              </div>
              <span className="ml-2 text-lg font-semibold text-gray-900">
                BloodWarriors
              </span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex-1 space-y-1 px-2 py-4">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                    isActive
                      ? 'bg-red-100 text-red-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-gray-200 p-4">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Sign out
            </button>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200">
          <div className="flex h-16 items-center px-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                {getRoleIcon(currentUser?.role)}
              </div>
              <span className="ml-2 text-lg font-semibold text-gray-900">
                BloodWarriors
              </span>
            </div>
          </div>
          <nav className="flex-1 space-y-1 px-2 py-4">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                    isActive
                      ? 'bg-red-100 text-red-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-gray-200 p-4">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Sign out
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1"></div>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <div className="flex items-center gap-x-2">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  {getRoleIcon(currentUser?.role)}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">
                    {currentUser?.name}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {currentUser?.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout; 