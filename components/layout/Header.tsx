import React from 'react';
import { Bell, Settings, User } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">BRUNING COST SYSTEM</h1>
              <p className="text-xs text-slate-500">AI-Powered Manufacturing Quotation</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Notificações"
            >
              <Bell className="w-5 h-5 text-slate-600" />
            </button>
            <button 
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Configurações"
            >
              <Settings className="w-5 h-5 text-slate-600" />
            </button>
            <div className="flex items-center space-x-2 pl-4 border-l border-slate-200">
              <User className="w-5 h-5 text-slate-600" />
              <span className="text-sm font-medium text-slate-700">João Silva</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;