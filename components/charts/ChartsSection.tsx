import React from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

const ChartsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Quote Volume */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
            Volume de Cotações
          </h3>
          <span className="text-xs text-slate-500">Últimos 7 dias</span>
        </div>
        <div className="h-48 flex items-end justify-between space-x-2">
          {[65, 85, 72, 90, 78, 95, 88].map((height, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg hover:from-blue-600 hover:to-blue-500 transition-all cursor-pointer"
                style={{ height: `${height}%` }}
              ></div>
              <span className="text-xs text-slate-500 mt-2">
                {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][i]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Accuracy Trends */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
            Tendência de Precisão
          </h3>
          <span className="text-xs text-slate-500">MAPE (erro médio)</span>
        </div>
        <div className="space-y-4">
          {[
            { month: 'Mês 1', value: 10.0, width: '10%', color: 'bg-red-400' },
            { month: 'Mês 2', value: 8.2, width: '8%', color: 'bg-yellow-400' },
            { month: 'Mês 3', value: 6.5, width: '6.5%', color: 'bg-green-400' },
            { month: 'Atual', value: 5.1, width: '5.1%', color: 'bg-green-500', bold: true },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className={`text-sm text-slate-600 ${item.bold ? 'font-medium' : ''}`}>{item.month}</span>
              <div className="flex-1 mx-4 bg-slate-200 rounded-full h-2">
                <div className={`${item.color} h-2 rounded-full`} style={{ width: item.width }}></div>
              </div>
              <span className={`text-sm ${item.bold ? 'font-bold text-green-600' : 'font-semibold text-slate-800'}`}>
                {item.value}% {item.bold && '✨'}
              </span>
            </div>
          ))}
          <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
            <p className="text-xs text-green-700">
              <strong>Melhorando!</strong> A IA está aprendendo com cada cotação. Precisão aumentou 49% desde o início.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartsSection;