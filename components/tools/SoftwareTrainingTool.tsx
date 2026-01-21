
import React, { useState } from 'react';

export const SoftwareTrainingTool: React.FC = () => {
  const [field, setField] = useState('Frontend Development');
  const bootcamps = [
    { name: 'Full Stack JavaScript', salary: '$85k - $120k', duration: '12 Weeks' },
    { name: 'Cloud Architecture (AWS)', salary: '$95k - $140k', duration: '16 Weeks' },
    { name: 'Data Science & AI', salary: '$100k - $160k', duration: '20 Weeks' },
    { name: 'Cybersecurity Pro', salary: '$90k - $130k', duration: '14 Weeks' }
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-indigo-50 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xl font-bold text-indigo-900 mb-6 flex items-center">
          <span className="mr-2">💻</span> Software Training Explorer
        </h3>
        <p className="text-xs text-gray-500 mb-4">Discover high-paying career paths in software engineering and IT.</p>
        
        <div className="space-y-3">
          {bootcamps.map((b, i) => (
            <div key={i} className="p-3 bg-indigo-50 rounded-xl border border-indigo-100 flex justify-between items-center group hover:bg-indigo-600 transition duration-300">
              <div>
                <div className="text-xs font-black text-indigo-900 group-hover:text-white uppercase tracking-tighter">{b.name}</div>
                <div className="text-[10px] text-indigo-500 group-hover:text-indigo-100">{b.duration} intensive</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-indigo-700 group-hover:text-white">{b.salary}</div>
                <div className="text-[10px] text-gray-400 group-hover:text-indigo-200">Avg. Starting</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button className="mt-6 w-full py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition shadow-md">
        Browse Free Courses
      </button>
    </div>
  );
};
