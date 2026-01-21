
import React, { useState } from 'react';
import { getExpertAdvice } from '../../services/geminiService';

export const PersonalInjuryTool: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'benefits' | 'ai' | 'local'>('benefits');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);
  const [locationInfo, setLocationInfo] = useState<string | null>(null);
  const [findingLocal, setFindingLocal] = useState(false);

  const handleAskAI = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const result = await getExpertAdvice("Personal Injury Law", query);
    setAdvice(result || "Unable to retrieve advice. Please try again.");
    setLoading(false);
  };

  const detectLocation = () => {
    setFindingLocal(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          // In a real app, we would reverse geocode. Here we use AI to guide the user based on coordinates or just general advice.
          setLocationInfo(`Coordinates detected: ${latitude.toFixed(2)}, ${longitude.toFixed(2)}. To find the best local personal injury attorney, look for firms with high Martindale-Hubbell ratings and 'No Win, No Fee' contingency structures in your metro area.`);
          setFindingLocal(false);
        },
        () => {
          setLocationInfo("Location access denied. Please search 'Personal Injury Attorney near me' in your browser for the most accurate local results.");
          setFindingLocal(false);
        }
      );
    } else {
      setLocationInfo("Geolocation is not supported by your browser.");
      setFindingLocal(false);
    }
  };

  return (
    <div className="bg-white p-0 rounded-2xl shadow-xl border border-indigo-100 overflow-hidden flex flex-col min-h-[450px]">
      <div className="p-6 bg-indigo-900 text-white">
        <h3 className="text-xl font-bold flex items-center">
          <span className="mr-2">⚖️</span> Personal Injury Legal Center
        </h3>
        <p className="text-xs text-indigo-200 mt-1">Professional guidance for accident victims.</p>
      </div>

      <div className="flex border-b border-gray-100 bg-gray-50">
        <button 
          onClick={() => setActiveTab('benefits')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition ${activeTab === 'benefits' ? 'text-indigo-600 bg-white border-b-2 border-indigo-600' : 'text-gray-500 hover:text-indigo-400'}`}
        >
          Why Hire?
        </button>
        <button 
          onClick={() => setActiveTab('ai')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition ${activeTab === 'ai' ? 'text-indigo-600 bg-white border-b-2 border-indigo-600' : 'text-gray-500 hover:text-indigo-400'}`}
        >
          AI Consult
        </button>
        <button 
          onClick={() => setActiveTab('local')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition ${activeTab === 'local' ? 'text-indigo-600 bg-white border-b-2 border-indigo-600' : 'text-gray-500 hover:text-indigo-400'}`}
        >
          Find Local
        </button>
      </div>

      <div className="p-6 flex-grow">
        {activeTab === 'benefits' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <h4 className="font-bold text-gray-900 text-sm">Importance of Professional Counsel:</h4>
            <ul className="space-y-3">
              {[
                { t: "Higher Settlements", d: "Statistically, victims with lawyers receive 3x more compensation than those without." },
                { t: "Contingency Fees", d: "Most personal injury attorneys work on a 'No Win, No Fee' basis, reducing your risk." },
                { t: "Insurance Negotiation", d: "Attorneys handle aggressive insurance adjusters trained to minimize your payout." },
                { t: "Legal Expertise", d: "Ensuring you meet all filing deadlines (Statutes of Limitations) for your state." }
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="h-5 w-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-800">{item.t}:</span>
                    <p className="text-[11px] text-gray-500 leading-relaxed">{item.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe your situation (e.g., 'Slip and fall at a grocery store, what are my rights?')"
              className="w-full px-4 py-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm min-h-[120px]"
            />
            <button
              onClick={handleAskAI}
              disabled={loading}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg flex items-center justify-center disabled:opacity-50"
            >
              {loading ? 'Analyzing Legal Principles...' : 'Get Preliminary Advice'}
            </button>
            {advice && (
              <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-indigo-50 text-[11px] leading-relaxed text-gray-700 max-h-40 overflow-y-auto">
                {advice}
              </div>
            )}
          </div>
        )}

        {activeTab === 'local' && (
          <div className="space-y-6 text-center animate-in fade-in duration-300 py-4">
            <div className="inline-flex items-center justify-center h-16 w-16 bg-indigo-100 rounded-full text-indigo-600 mb-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h4 className="font-bold text-gray-900">Locate Expert Representation</h4>
            <p className="text-xs text-gray-500 px-4">Detect your current location to get advice on finding specialized attorneys in your jurisdiction.</p>
            
            <button 
              onClick={detectLocation}
              disabled={findingLocal}
              className="px-6 py-2 border-2 border-indigo-600 text-indigo-600 rounded-full font-bold text-sm hover:bg-indigo-600 hover:text-white transition-all disabled:opacity-50"
            >
              {findingLocal ? 'Locating...' : 'Search Nearby'}
            </button>

            {locationInfo && (
              <div className="mt-4 p-4 bg-indigo-50 rounded-xl text-[11px] text-indigo-900 border border-indigo-100 text-left">
                {locationInfo}
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="p-4 bg-gray-50 border-t border-gray-100">
        <p className="text-[10px] text-gray-400 text-center italic leading-tight">
          Disclaimer: This tool is for informational purposes only and does not constitute legal advice or an attorney-client relationship.
        </p>
      </div>
    </div>
  );
};
