
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { FullEstimate } from '../types';

interface SummaryProps {
  estimate: FullEstimate | null;
  loading: boolean;
}

const COLORS = ['#10b981', '#34d399', '#059669', '#6ee7b7', '#047857', '#a7f3d0'];

export const Summary: React.FC<SummaryProps> = ({ estimate, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mb-4"></div>
        <p className="text-slate-500 font-medium italic">Jenga Bill'd is analyzing local market rates...</p>
      </div>
    );
  }

  if (!estimate) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="bg-emerald-50 p-4 rounded-full mb-4">
          <svg className="w-12 h-12 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Build Your Value Plan</h3>
        <p className="text-slate-500 max-w-xs">Configure your rooms and select your country of build to see a localized AI cost estimate.</p>
      </div>
    );
  }

  const symbol = estimate.currencySymbol || '$';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-emerald-600 text-white rounded-2xl p-6 shadow-lg shadow-emerald-200">
          <p className="text-emerald-100 text-sm font-medium mb-1 uppercase tracking-wider">Estimated Total Cost</p>
          <h2 className="text-4xl font-bold">{symbol}{estimate.totalCost.toLocaleString()}</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <p className="text-slate-500 text-xs font-bold uppercase mb-1">Cost / Sq. Ft.</p>
            <h2 className="text-xl font-bold text-slate-800">{symbol}{estimate.costPerSqFt.toLocaleString()}</h2>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <p className="text-slate-500 text-xs font-bold uppercase mb-1">Total Sq. Ft.</p>
            <h2 className="text-xl font-bold text-slate-800">{estimate.totalSqFt.toLocaleString()}</h2>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-6 flex items-center">
          <svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
          </svg>
          Cost Allocation
        </h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={estimate.breakdown}
                dataKey="estimatedCost"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={60}
                label={({ name }) => name.split(' ')[0]}
              >
                {estimate.breakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${symbol}${value.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-6 flex items-center">
          <svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          Itemized Estimate
        </h3>
        <div className="space-y-4 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
          {estimate.breakdown.map((item, idx) => (
            <div key={idx} className="flex justify-between items-start border-b border-slate-50 pb-2">
              <div className="flex-1 pr-4">
                <h4 className="font-semibold text-sm text-slate-800">{item.category}</h4>
                <p className="text-[11px] text-slate-500 leading-tight">{item.description}</p>
              </div>
              <span className="font-bold text-sm text-emerald-700 whitespace-nowrap">{symbol}{item.estimatedCost.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 text-emerald-50 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <h3 className="text-white font-bold mb-3 flex items-center relative z-10">
          <svg className="w-5 h-5 mr-2 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.335 16.506a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM11 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          Jenga Bill'd Local Savings Advice
        </h3>
        <p className="text-sm leading-relaxed italic relative z-10 opacity-90">
          "{estimate.aiAdvice}"
        </p>
      </div>
    </div>
  );
};
