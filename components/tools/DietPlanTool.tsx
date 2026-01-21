
import React, { useState } from 'react';

export const DietPlanTool: React.FC = () => {
  const [goal, setGoal] = useState('Weight Loss');
  const [activity, setActivity] = useState('Moderate');

  const getSummary = () => {
    if (goal === 'Weight Loss') return "Target 1800-2000 cal/day with high protein (1.2g/kg) and moderate fiber.";
    if (goal === 'Muscle Gain') return "Target 2800-3000 cal/day with surplus protein (1.8g/kg) and complex carbs.";
    return "Balanced 2200 cal/day focusing on micronutrients and anti-inflammatory whole foods.";
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-rose-50 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xl font-bold text-rose-900 mb-6 flex items-center">
          <span className="mr-2">🥗</span> Personalized Diet Planner
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Primary Health Goal</label>
            <select 
              value={goal} onChange={(e) => setGoal(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-rose-500 outline-none"
            >
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>General Wellness</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Activity Level</label>
            <select 
              value={activity} onChange={(e) => setActivity(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-rose-500 outline-none"
            >
              <option>Sedentary</option>
              <option>Moderate</option>
              <option>Active / Athlete</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-rose-50 rounded-xl border border-rose-100">
        <div className="text-[10px] font-black text-rose-600 uppercase mb-2 tracking-widest">Macro Strategy</div>
        <p className="text-xs text-rose-900 leading-relaxed font-medium italic">"{getSummary()}"</p>
      </div>
      
      <p className="text-[10px] text-gray-400 mt-4 text-center">Consult a dietitian before starting a new regimen.</p>
    </div>
  );
};
