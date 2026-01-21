
import React, { useState } from 'react';
import { getExpertAdvice } from '../../services/geminiService';

interface NicheAIToolProps {
  title: string;
  icon: string;
  color: string;
  topic: string;
  promptPlaceholder: string;
}

export const NicheAITool: React.FC<NicheAIToolProps> = ({ title, icon, color, topic, promptPlaceholder }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleQuery = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const advice = await getExpertAdvice(topic, query);
    setResult(advice || null);
    setLoading(false);
  };

  const colorVariants: any = {
    blue: 'border-blue-50 text-blue-900 bg-blue-600',
    emerald: 'border-emerald-50 text-emerald-900 bg-emerald-600',
    indigo: 'border-indigo-50 text-indigo-900 bg-indigo-600',
    amber: 'border-amber-50 text-amber-900 bg-amber-600',
    slate: 'border-slate-50 text-slate-900 bg-slate-800',
  };

  return (
    <div className={`bg-white p-6 rounded-2xl shadow-xl border ${colorVariants[color].split(' ')[0]}`}>
      <h3 className={`text-xl font-bold mb-6 flex items-center ${colorVariants[color].split(' ')[1]}`}>
        <span className="mr-2">{icon}</span> {title}
      </h3>
      <div className="space-y-4">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={promptPlaceholder}
          className="w-full px-4 py-2 bg-gray-50 border rounded-lg focus:ring-2 focus:outline-none min-h-[80px] text-sm"
        />
        <button
          onClick={handleQuery}
          disabled={loading}
          className={`w-full py-3 text-white rounded-xl font-bold transition shadow-lg flex items-center justify-center ${colorVariants[color].split(' ')[2]} hover:opacity-90`}
        >
          {loading ? 'Consulting...' : `Ask ${title}`}
        </button>
        {result && (
          <div className="mt-4 p-4 bg-gray-50 rounded-xl max-h-40 overflow-y-auto border border-gray-100">
            <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-wrap">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
};
