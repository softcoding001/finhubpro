
import React, { useState, useEffect } from 'react';

export const ForexCalculator: React.FC = () => {
  const [balance, setBalance] = useState<number>(10000);
  const [riskPercent, setRiskPercent] = useState<number>(1);
  const [stopLoss, setStopLoss] = useState<number>(20);
  const [pipValue, setPipValue] = useState<number>(10); // Standard lot default for USD pairs
  const [positionSize, setPositionSize] = useState<number>(0);
  const [amountAtRisk, setAmountAtRisk] = useState<number>(0);

  useEffect(() => {
    const riskAmount = (balance * riskPercent) / 100;
    const lotSize = riskAmount / (stopLoss * pipValue);
    setAmountAtRisk(riskAmount);
    setPositionSize(Number(lotSize.toFixed(2)));
  }, [balance, riskPercent, stopLoss, pipValue]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-violet-50">
      <h3 className="text-xl font-bold text-violet-900 mb-6 flex items-center">
        <span className="mr-2">💱</span> Forex Position Size Calculator
      </h3>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Account Balance ($)</label>
            <input 
              type="number" value={balance} onChange={(e) => setBalance(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-violet-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Risk (%)</label>
            <input 
              type="number" value={riskPercent} step="0.1" onChange={(e) => setRiskPercent(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-violet-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Stop Loss (Pips)</label>
            <input 
              type="number" value={stopLoss} onChange={(e) => setStopLoss(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-violet-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Pip Value ($/Lot)</label>
            <select 
              value={pipValue} 
              onChange={(e) => setPipValue(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-violet-500 outline-none appearance-none"
            >
              <option value={10}>Standard Lot ($10/pip)</option>
              <option value={1}>Mini Lot ($1/pip)</option>
              <option value={0.1}>Micro Lot ($0.1/pip)</option>
            </select>
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl p-5 text-white shadow-lg transform transition hover:scale-[1.02]">
          <div className="flex justify-between items-center mb-3 border-b border-white/20 pb-3">
            <span className="text-sm font-medium opacity-90">Recommended Lot Size</span>
            <span className="text-2xl font-black">{positionSize} <span className="text-xs font-normal">Lots</span></span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium opacity-90">Amount at Risk</span>
            <span className="text-xl font-bold">${amountAtRisk.toLocaleString()}</span>
          </div>
        </div>
        
        <p className="text-[10px] text-gray-400 italic text-center">
          *Calculated based on standard USD base currency. Trading involves significant risk.
        </p>
      </div>
    </div>
  );
};
