
import React, { useState } from 'react';

export const DebtConsolidationTool: React.FC = () => {
  const [currentDebt, setCurrentDebt] = useState(25000);
  const [currentAPR, setCurrentAPR] = useState(22);
  const [newAPR, setNewAPR] = useState(8.9);
  const [savings, setSavings] = useState<number | null>(null);

  const calculate = () => {
    const monthlyCurrent = (currentDebt * (currentAPR / 100)) / 12;
    const monthlyNew = (currentDebt * (newAPR / 100)) / 12;
    setSavings(Math.round(monthlyCurrent - monthlyNew));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-rose-50">
      <h3 className="text-xl font-bold text-rose-900 mb-6 flex items-center">
        <span className="mr-2">💸</span> Debt Consolidation Savings
      </h3>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Total Debt ($)</label>
          <input 
            type="number" value={currentDebt} onChange={(e) => setCurrentDebt(Number(e.target.value))}
            className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Avg Current APR %</label>
            <input 
              type="number" value={currentAPR} onChange={(e) => setCurrentAPR(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">New Loan APR %</label>
            <input 
              type="number" value={newAPR} onChange={(e) => setNewAPR(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
            />
          </div>
        </div>
        <button 
          onClick={calculate}
          className="w-full py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition shadow-lg"
        >
          Calculate Monthly Savings
        </button>
        {savings !== null && (
          <div className="mt-4 p-4 bg-rose-50 rounded-xl text-center border border-rose-100">
            <p className="text-[10px] text-rose-700 uppercase font-black tracking-widest">Monthly Interest Savings</p>
            <p className="text-3xl font-black text-rose-900">${savings}</p>
            <p className="text-xs text-rose-600 font-bold mt-1">That's ${(savings * 12).toLocaleString()} per year!</p>
          </div>
        )}
      </div>
    </div>
  );
};
