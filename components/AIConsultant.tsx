
import React, { useState } from 'react';
import { getExpertAdvice } from '../services/geminiService';

export const AIConsultant: React.FC<{ topic: string }> = ({ topic }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const result = await getExpertAdvice(topic, query);
    setResponse(result || null);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 to-blue-800 rounded-3xl p-6 text-white shadow-2xl mt-8">
      <div className="flex items-center space-x-3 mb-4">
        <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        <div>
          <h4 className="font-bold text-lg">AI ${topic} Assistant</h4>
          <p className="text-indigo-100 text-xs opacity-80">Powered by Gemini 3 Flash</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Ask me anything about ${topic.toLowerCase()}... (e.g., "Compare term insurance vs endowment plans")`}
          className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 min-h-[100px]"
        />
        <button
          onClick={handleAsk}
          disabled={loading}
          className="w-full bg-white text-indigo-900 py-3 rounded-xl font-bold hover:bg-indigo-50 transition flex items-center justify-center space-x-2"
        >
          {loading ? (
            <span className="flex items-center space-x-2">
              <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              Thinking...
            </span>
          ) : (
            <span>Get Expert Advice</span>
          )}
        </button>
        
        {response && (
          <div className="mt-6 bg-white/5 rounded-2xl p-6 border border-white/10 overflow-auto max-h-[400px] scrollbar-thin scrollbar-thumb-white/20">
             <div className="prose prose-invert prose-sm max-w-none text-indigo-50 opacity-90 leading-relaxed whitespace-pre-wrap">
               {response}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
