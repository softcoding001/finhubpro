
import React, { useState, useEffect } from 'react';

type DriverHistory = 'clean' | 'minor' | 'major';
type CoverageType = 'basic' | 'standard' | 'full';

export const AutoInsuranceTool: React.FC = () => {
  const [carYear, setCarYear] = useState<number>(2020);
  const [carValue, setCarValue] = useState<number>(25000);
  const [driverAge, setDriverAge] = useState<number>(35);
  const [history, setHistory] = useState<DriverHistory>('clean');
  const [coverage, setCoverage] = useState<CoverageType>('standard');
  const [annualMileage, setAnnualMileage] = useState<number>(12000);
  const [estimate, setEstimate] = useState<number>(0);

  useEffect(() => {
    // Base annual premium
    let premium = 600;

    // Car Value Factor (roughly 1.2% of value)
    premium += carValue * 0.012;

    // Age Factor
    if (driverAge < 21) premium *= 2.2;
    else if (driverAge < 25) premium *= 1.6;
    else if (driverAge > 70) premium *= 1.2;

    // Car Year Factor (newer cars cost more to repair, older might lack safety)
    const currentYear = new Date().getFullYear();
    const ageOfCar = currentYear - carYear;
    if (ageOfCar < 3) premium *= 1.15;
    else if (ageOfCar > 15) premium *= 1.1;

    // Driver History Factor
    const historyFactors = { clean: 1.0, minor: 1.35, major: 2.1 };
    premium *= historyFactors[history];

    // Coverage Level Factor
    const coverageFactors = { basic: 0.8, standard: 1.0, full: 1.6 };
    premium *= coverageFactors[coverage];

    // Mileage Factor
    if (annualMileage > 15000) premium *= 1.1;
    else if (annualMileage < 5000) premium *= 0.9;

    setEstimate(Math.round(premium / 12));
  }, [carYear, carValue, driverAge, history, coverage, annualMileage]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-orange-50 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xl font-bold text-orange-900 mb-6 flex items-center">
          <span className="mr-2">🚗</span> Auto Insurance Pro Quote
        </h3>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Car Year</label>
              <input
                type="number"
                value={carYear}
                onChange={(e) => setCarYear(Number(e.target.value))}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Car Value ($)</label>
              <input
                type="number"
                value={carValue}
                onChange={(e) => setCarValue(Number(e.target.value))}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Driver Age</label>
              <input
                type="number"
                value={driverAge}
                onChange={(e) => setDriverAge(Number(e.target.value))}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Driving History</label>
              <select
                value={history}
                onChange={(e) => setHistory(e.target.value as DriverHistory)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-semibold focus:ring-2 focus:ring-orange-500 outline-none"
              >
                <option value="clean">Clean Record</option>
                <option value="minor">1-2 Minor Accid.</option>
                <option value="major">Major Violations</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Coverage Level</label>
            <div className="flex gap-2">
              {(['basic', 'standard', 'full'] as CoverageType[]).map((c) => (
                <button
                  key={c}
                  onClick={() => setCoverage(c)}
                  className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-tighter transition ${
                    coverage === c ? 'bg-orange-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-5 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 opacity-10">
           <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>
        </div>
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Estimated Premium</span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-black">${estimate}</span>
            <span className="text-sm font-medium opacity-80">/ month</span>
          </div>
          <p className="text-[10px] text-orange-100 mt-3 italic leading-tight">
            *Includes theft protection and liability. Final rates based on VIN and state.
          </p>
        </div>
      </div>
    </div>
  );
};
