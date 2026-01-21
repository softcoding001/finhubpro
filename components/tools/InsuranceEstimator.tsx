
import React, { useState } from 'react';

type InsuranceType = 'Auto' | 'Life' | 'Pet';

export const InsuranceEstimator: React.FC = () => {
  const [type, setType] = useState<InsuranceType>('Auto');
  const [age, setAge] = useState(30);
  const [value, setValue] = useState(50000);
  const [estimate, setEstimate] = useState<number | null>(null);

  const calculate = () => {
    let base = 0;
    if (type === 'Auto') base = (value * 0.02) / (age / 20);
    if (type === 'Life') base = (value * 0.005) * (age / 25);
    if (type === 'Pet') base = 30 + (age > 5 ? 20 : 0);
    setEstimate(Math.round(base / 12));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-orange-50">
      <h3 className="text-xl font-bold text-orange-900 mb-6 flex items-center">
        <span className="mr-2">🛡️</span> Quick Insurance Estimator
      </h3>
      <div className="flex gap-2 mb-6">
        {(['Auto', 'Life', 'Pet'] as InsuranceType[]).map((t) => (
          <button
            key={t}
            onClick={() => { setType(t); setEstimate(null); }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${type === t ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
            {type === 'Pet' ? 'Pet Age' : 'Your Age'}
          </label>
          <input 
            type="number" value={age} onChange={(e) => setAge(Number(e.target.value))}
            className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
          />
        </div>
        {type !== 'Pet' && (
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Coverage Amount ($)</label>
            <input 
              type="number" value={value} onChange={(e) => setValue(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
        )}
        <button 
          onClick={calculate}
          className="w-full py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition shadow-lg"
        >
          Get Free Estimate
        </button>
        {estimate !== null && (
          <div className="mt-4 p-4 bg-orange-50 rounded-xl text-center border border-orange-100">
            <p className="text-[10px] text-orange-700 uppercase font-black tracking-widest">Est. Monthly Premium</p>
            <p className="text-3xl font-black text-orange-900">${estimate}</p>
            <p className="text-[10px] text-orange-400 mt-1 italic">*Final quotes subject to underwriting</p>
          </div>
        )}
      </div>
    </div>
  );
};
