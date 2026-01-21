
import React, { useState, useEffect } from 'react';

export const EMICalculator: React.FC = () => {
  const [amount, setAmount] = useState<number>(1000000);
  const [rate, setRate] = useState<number>(8.5);
  const [tenure, setTenure] = useState<number>(20); // years
  const [emi, setEmi] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);

  useEffect(() => {
    const p = amount;
    const r = rate / 12 / 100;
    const n = tenure * 12;
    const emiCalc = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(Math.round(emiCalc));
    setTotalInterest(Math.round(emiCalc * n - p));
  }, [amount, rate, tenure]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-blue-50">
      <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center">
        <span className="mr-2">📊</span> Home & Personal Loan EMI Calculator
      </h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Loan Amount ($)</label>
          <input 
            type="range" min="100000" max="10000000" step="50000" 
            value={amount} onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <input 
            type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-2 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-lg font-semibold"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Interest Rate (%)</label>
            <input 
              type="number" value={rate} step="0.1" onChange={(e) => setRate(Number(e.target.value))}
              className="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-lg font-semibold"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tenure (Years)</label>
            <input 
              type="number" value={tenure} onChange={(e) => setTenure(Number(e.target.value))}
              className="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-lg font-semibold"
            />
          </div>
        </div>

        <div className="bg-blue-600 rounded-xl p-6 text-white">
          <div className="flex justify-between items-center mb-4 border-b border-blue-400 pb-4">
            <span className="opacity-90">Monthly EMI</span>
            <span className="text-2xl font-bold">${emi.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="opacity-90">Total Interest Payable</span>
            <span className="font-semibold">${totalInterest.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
