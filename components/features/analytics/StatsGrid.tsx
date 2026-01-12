import React from 'react';
import { Clock, TrendingUp, CheckCircle } from 'lucide-react';
import UploadCard from '../upload/UploadCard';

interface StatsGridProps {
  onFileUpload: (file: File) => void;
}

const StatsGrid: React.FC<StatsGridProps> = ({ onFileUpload }) => {
  const stats = {
    today: 23,
    todayChange: '+15%',
    thisWeek: 156,
    winRate: 29,
    winRateChange: '+4pp'
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <UploadCard onFileUpload={onFileUpload} />

      {/* Today Stats */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-slate-600 text-sm font-medium">Hoje</p>
            <p className="text-3xl font-bold text-slate-800 mt-2">{stats.today}</p>
            <p className="text-sm text-slate-500 mt-1">Cotações</p>
          </div>
          <Clock className="w-8 h-8 text-blue-500" />
        </div>
        <div className="mt-4 flex items-center">
          <span className="text-green-600 text-sm font-semibold">{stats.todayChange}</span>
          <span className="text-slate-500 text-xs ml-2">vs ontem</span>
        </div>
      </div>

      {/* Week Stats */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-slate-600 text-sm font-medium">Esta Semana</p>
            <p className="text-3xl font-bold text-slate-800 mt-2">{stats.thisWeek}</p>
            <p className="text-sm text-slate-500 mt-1">Cotações</p>
          </div>
          <TrendingUp className="w-8 h-8 text-blue-500" />
        </div>
        <div className="mt-4">
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: '78%' }}></div>
          </div>
        </div>
      </div>

      {/* Win Rate */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-slate-600 text-sm font-medium">Taxa de Ganho</p>
            <p className="text-3xl font-bold text-slate-800 mt-2">{stats.winRate}%</p>
            <p className="text-sm text-slate-500 mt-1">Win Rate</p>
          </div>
          <CheckCircle className="w-8 h-8 text-green-500" />
        </div>
        <div className="mt-4 flex items-center">
          <span className="text-green-600 text-sm font-semibold">▲ {stats.winRateChange}</span>
          <span className="text-slate-500 text-xs ml-2">melhorando</span>
        </div>
      </div>
    </div>
  );
};

export default StatsGrid;