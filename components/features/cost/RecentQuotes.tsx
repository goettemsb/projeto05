import React from 'react';
import { FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const RecentQuotes: React.FC = () => {
  const recentQuotes = [
    { id: 'BRN-12345-001', status: 'processing', customer: 'ABC Auto', qty: '1,000', value: 'R$28.4k', date: 'Hoje' },
    { id: 'BRN-12344-003', status: 'approved', customer: 'XYZ Ind.', qty: '5,000', value: 'R$142k', date: 'Hoje' },
    { id: 'BRN-12343-002', status: 'processing', customer: 'DEF Mfg.', qty: '2,500', value: 'R$67k', date: 'Hoje' },
    { id: 'BRN-12342-005', status: 'approved', customer: 'GHI Corp', qty: '10,000', value: 'R$284k', date: 'Ontem' },
    { id: 'BRN-12341-001', status: 'review', customer: 'JKL Ltd.', qty: '500', value: 'R$15k', date: 'Ontem' },
  ];

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'processing': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'approved': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'review': return <AlertCircle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch(status) {
      case 'processing': return 'Processando';
      case 'approved': return 'Aprovado';
      case 'review': return 'Revisar';
      default: return 'Pendente';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-blue-600" />
            Cotações Recentes
          </h2>
          <button className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors">
            Ver Todas →
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Código</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Qtd</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Valor</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Data</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {recentQuotes.map((quote, index) => (
              <tr key={index} className="hover:bg-slate-50 transition-colors cursor-pointer">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(quote.status)}
                    <span className="text-xs font-medium text-slate-600">{getStatusText(quote.status)}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-mono font-medium text-slate-800">{quote.id}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-slate-700">{quote.customer}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-slate-600">{quote.qty}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-semibold text-slate-800">{quote.value}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-slate-500">{quote.date}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentQuotes;