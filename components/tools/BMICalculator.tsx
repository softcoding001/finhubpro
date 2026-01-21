
import React, { useState } from 'react';

export const BMICalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(170);
  const [bmi, setBmi] = useState<number | null>(null);

  const calculate = () => {
    const hMeter = height / 100;
    const result = weight / (hMeter * hMeter);
    setBmi(Number(result.toFixed(1)));
  };

  const getStatus = (val: number) => {
    if (val < 18.5) return { text: "Underweight", color: "text-yellow-600" };
    if (val < 25) return { text: "Healthy Weight", color: "text-green-600" };
    if (val < 30) return { text: "Overweight", color: "text-orange-600" };
    return { text: "Obese", color: "text-red-600" };
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-emerald-50">
      <h3 className="text-xl font-bold text-emerald-900 mb-6 flex items-center">
        <span className="mr-2">⚖️</span> Health BMI Calculator
      </h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Weight (kg)</label>
          <input 
            type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Height (cm)</label>
          <input 
            type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <button 
          onClick={calculate}
          className="w-full py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition"
        >
          Calculate BMI
        </button>
        {bmi && (
          <div className="mt-4 p-4 bg-emerald-50 rounded-lg text-center">
            <p className="text-sm text-emerald-700 uppercase tracking-wider font-bold">Your BMI</p>
            <p className="text-4xl font-black text-emerald-900">{bmi}</p>
            <p className={`mt-1 font-bold ${getStatus(bmi).color}`}>{getStatus(bmi).text}</p>
          </div>
        )}
      </div>
    </div>
  );
};
