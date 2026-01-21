
import React, { useState } from 'react';
import { getExpertAdvice } from '../../services/geminiService';

export const CreditCardTool: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'types' | 'rewards' | 'ai'>('types');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);

  const handleAskAI = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const result = await getExpertAdvice("Credit Cards & Personal Finance", query);
    setAdvice(result || "Unable to retrieve advice. Please try again.");
    setLoading(false);
  };

  const cardTypes = [
    { name: "Cash Back", desc: "Earn a percentage of every purchase back as cash. Best for everyday spending." },
    { name: "Travel Rewards", desc: "Earn points or miles for flights and hotels. Best for frequent travelers." },
    { name: "Balance Transfer", desc: "0% intro APR on transferred debt. Best for paying down existing balances." },
    { name: "Secured Cards", desc: "Requires a security deposit. Best for building or rebuilding credit score." }
  ];

  return (
    <div className="bg-white p-0 rounded-2xl shadow-xl border border-slate-100 overflow-hidden flex flex-col min-h-[450px]">
      <div className="p-6 bg-slate-900 text-white">
        <h3 className="text-xl font-bold flex items-center">
          <span className="mr-2">💳</span> Credit Card Strategist
        </h3>
        <p className="text-xs text-slate-400 mt-1">Optimize your wallet for rewards and low interest.</p>
      </div>

      <div className="flex border-b border-gray-100 bg-gray-50">
        <button 
          onClick={() => setActiveTab('types')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider transition ${activeTab === 'types' ? 'text-slate-900 bg-white border-b-2 border-slate-900' : 'text-gray-500 hover:text-slate-600'}`}
        >
          Card Types
        </button>
        <button 
          onClick={() => setActiveTab('rewards')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider transition ${activeTab === 'rewards' ? 'text-slate-900 bg-white border-b-2 border-slate-900' : 'text-gray-500 hover:text-slate-600'}`}
        >
          Rewards & APR
        </button>
        <button 
          onClick={() => setActiveTab('ai')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider transition ${activeTab === 'ai' ? 'text-slate-900 bg-white border-b-2 border-slate-900' : 'text-gray-500 hover:text-slate-600'}`}
        >
          AI Advisor
        </button>
      </div>

      <div className="p-6 flex-grow">
        {activeTab === 'types' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <h4 className="font-bold text-slate-900 text-sm">Finding Your Perfect Match:</h4>
            <div className="grid grid-cols-1 gap-3">
              {cardTypes.map((type, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-300 transition">
                  <div className="text-xs font-black text-slate-800 mb-1 uppercase tracking-tighter">{type.name}</div>
                  <p className="text-[11px] text-slate-500 leading-tight">{type.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'rewards' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
              <h4 className="font-bold text-amber-900 text-xs uppercase mb-2">The Golden Rule of APR</h4>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Rewards are only valuable if you pay your balance in full every month. With average APRs exceeding 20%, carrying a balance will cost far more in interest than you'll ever earn in points.
              </p>
            </div>
            <ul className="space-y-3">
              {[
                { t: "Sign-up Bonuses", d: "The fastest way to earn points, often requiring a minimum spend in 3 months." },
                { t: "Category Multipliers", d: "Some cards offer 3x-5x back on dining, travel, or groceries." },
                { t: "Variable vs Fixed APR", d: "Most cards have variable rates that change with the Prime Rate." }
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="h-5 w-5 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    <span className="text-[10px] font-bold">{i+1}</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-800">{item.t}:</span>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{item.d}</p>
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
              placeholder="e.g., 'What is a good credit score for a travel card?' or 'Explain how interest is calculated.'"
              className="w-full px-4 py-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-slate-500 outline-none text-sm min-h-[120px]"
            />
            <button
              onClick={handleAskAI}
              disabled={loading}
              className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition shadow-lg flex items-center justify-center disabled:opacity-50"
            >
              {loading ? 'Consulting Financial AI...' : 'Ask Credit Advisor'}
            </button>
            {advice && (
              <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200 text-[11px] leading-relaxed text-slate-700 max-h-40 overflow-y-auto">
                {advice}
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="p-4 bg-gray-50 border-t border-gray-100">
        <p className="text-[10px] text-gray-400 text-center italic leading-tight">
          Disclaimer: Credit card offers change frequently. Always read the Schumer Box for exact APRs and fees before applying.
        </p>
      </div>
    </div>
  );
};
