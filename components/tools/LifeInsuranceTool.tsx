
import React, { useState, useEffect } from 'react';

export const LifeInsuranceTool: React.FC = () => {
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [isSmoker, setIsSmoker] = useState<boolean>(false);
  const [healthClass, setHealthClass] = useState<'preferred' | 'standard' | 'substandard'>('preferred');
  const [coverage, setCoverage] = useState<number>(500000);
  const [term, setTerm] = useState<number>(20);
  const [monthlyPremium, setMonthlyPremium] = useState<number>(0);

  useEffect(() => {
    // Basic actuarial logic simulation
    let baseRate = (coverage / 1000) * 0.15; // $0.15 per $1000 base
    
    // Age factor: increases exponentially
    const ageFactor = Math.pow(1.07, Math.max(0, age - 20));
    
    // Gender factor
    const genderFactor = gender === 'male' ? 1.2 : 1.0;
    
    // Smoker factor: huge impact
    const smokerFactor = isSmoker ? 3.5 : 1.0;
    
    // Health class factor
    const healthFactors = {
      preferred: 0.8,
      standard: 1.0,
      substandard: 1.5
    };
    
    // Term factor
    const termFactor = 1 + (term / 100);

    const calculated = baseRate * ageFactor * genderFactor * smokerFactor * healthFactors[healthClass] * termFactor;
    setMonthlyPremium(Math.round(calculated / 12));
  }, [age, gender, isSmoker, healthClass, coverage, term]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-sky-50">
      <h3 className="text-xl font-bold text-sky-900 mb-6 flex items-center">
        <span className="mr-2">🛡️</span> Advanced Life Insurance Planner
      </h3>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Age</label>
            <input 
              type="number" value={age} onChange={(e) => setAge(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Gender</label>
            <select 
              value={gender} onChange={(e) => setGender(e.target.value as any)}
              className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2 pt-6">
            <input 
              type="checkbox" checked={isSmoker} onChange={(e) => setIsSmoker(e.target.checked)}
              id="smoker-check"
              className="w-4 h-4 text-sky-600 border-gray-300 rounded focus:ring-sky-500"
            />
            <label htmlFor="smoker-check" className="text-sm font-bold text-gray-700 cursor-pointer">Smoker Status</label>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Health Class</label>
            <select 
              value={healthClass} onChange={(e) => setHealthClass(e.target.value as any)}
              className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
            >
              <option value="preferred">Excellent (Preferred)</option>
              <option value="standard">Good (Standard)</option>
              <option value="substandard">Fair (Substandard)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Coverage ($ {coverage.toLocaleString()})</label>
          <input 
            type="range" min="100000" max="5000000" step="50000" 
            value={coverage} onChange={(e) => setCoverage(Number(e.target.value))}
            className="w-full h-2 bg-sky-100 rounded-lg appearance-none cursor-pointer accent-sky-600"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Term Length</label>
          <div className="flex gap-2">
            {[10, 20, 30].map(t => (
              <button 
                key={t}
                onClick={() => setTerm(t)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${term === t ? 'bg-sky-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                {t} Years
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-sky-600 to-blue-700 rounded-xl p-5 text-white shadow-inner mt-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium opacity-80 uppercase tracking-widest">Estimated Premium</span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-black">${monthlyPremium}</span>
            <span className="text-sm font-medium opacity-80">/ month</span>
          </div>
          <p className="text-[10px] text-sky-100 mt-3 italic leading-tight">
            Factors like BMI, medical history, and hobbies will affect final underwriting.
          </p>
        </div>
      </div>
    </div>
  );
};
