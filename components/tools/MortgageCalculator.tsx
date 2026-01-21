
import React, { useState, useEffect } from 'react';

export const MortgageCalculator: React.FC = () => {
  const [price, setPrice] = useState(400000);
  const [downPayment, setDownPayment] = useState(80000);
  const [interest, setInterest] = useState(6.5);
  const [years, setYears] = useState(30);
  const [monthly, setMonthly] = useState(0);

  useEffect(() => {
    const loanAmount = Math.max(0, price - downPayment);
    const r = interest / 100 / 12;
    const n = years * 12;
    if (r === 0) {
      setMonthly(Math.round(loanAmount / n));
    } else {
      const payment = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setMonthly(Math.round(payment));
    }
  }, [price, downPayment, interest, years]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-teal-50 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xl font-bold text-teal-900 mb-6 flex items-center">
          <span className="mr-2">🏠</span> Mortgage & Refinance
        </h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Home Price ($)</label>
              <input 
                type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Down Payment ($)</label>
              <input 
                type="number" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Interest Rate %</label>
              <input 
                type="number" value={interest} step="0.1" onChange={(e) => setInterest(Number(e.target.value))}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Term (Years)</label>
              <select 
                value={years} 
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-teal-500 outline-none"
              >
                <option value={10}>10 Years</option>
                <option value={15}>15 Years</option>
                <option value={20}>20 Years</option>
                <option value={30}>30 Years</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-br from-teal-600 to-emerald-700 rounded-xl p-5 text-white shadow-lg">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Monthly P&I Payment</span>
        </div>
        <div className="flex items-baseline space-x-2">
          <span className="text-4xl font-black">${monthly.toLocaleString()}</span>
          <span className="text-sm font-medium opacity-80">/ month</span>
        </div>
        <p className="text-[10px] text-teal-100 mt-3 leading-tight">
          Estimate includes principal and interest only. Real estate taxes and insurance are extra.
        </p>
      </div>
    </div>
  );
};
