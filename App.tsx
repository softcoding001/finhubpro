
import React, { useState } from 'react';
import { ARTICLES } from './constants';
import { NicheType } from './types';
import { AdPlaceholder } from './components/AdPlaceholder';
import { EMICalculator } from './components/tools/EMICalculator';
import { BMICalculator } from './components/tools/BMICalculator';
import { ForexCalculator } from './components/tools/ForexCalculator';
import { InsuranceEstimator } from './components/tools/InsuranceEstimator';
import { AutoInsuranceTool } from './components/tools/AutoInsuranceTool';
import { LifeInsuranceTool } from './components/tools/LifeInsuranceTool';
import { DebtConsolidationTool } from './components/tools/DebtConsolidationTool';
import { PersonalInjuryTool } from './components/tools/PersonalInjuryTool';
import { MortgageCalculator } from './components/tools/MortgageCalculator';
import { CreditCardTool } from './components/tools/CreditCardTool';
import { SoftwareTrainingTool } from './components/tools/SoftwareTrainingTool';
import { DietPlanTool } from './components/tools/DietPlanTool';
import { NicheAITool } from './components/tools/NicheAITool';
import { AIConsultant } from './components/AIConsultant';
import { MobileBottomNav } from './components/MobileBottomNav';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredArticles = activeCategory === 'All' 
    ? ARTICLES 
    : ARTICLES.filter(a => a.category === activeCategory);

  const categories = ['All', ...Object.values(NicheType)];

  return (
    <div className="min-h-screen pb-32 md:pb-10">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveCategory('All')}>
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="text-xl font-black text-gray-900 tracking-tight">FinHub<span className="text-blue-600">Pro</span></span>
            </div>
            
            <nav className="hidden lg:flex space-x-6 text-sm font-semibold text-gray-600">
              {['Finance', 'Insurance', 'Legal', 'Real Estate', 'Education', 'Health'].map(cat => {
                 const typeKey = cat.toUpperCase().replace(' ', '_').replace('&', '').replace('  ', '_');
                 // Mapping logic for standard names to enum
                 let type = NicheType.FINANCE;
                 if (cat === 'Insurance') type = NicheType.INSURANCE;
                 if (cat === 'Legal') type = NicheType.LEGAL;
                 if (cat === 'Real Estate') type = NicheType.REAL_ESTATE;
                 if (cat === 'Education') type = NicheType.EDUCATION;
                 if (cat === 'Health') type = NicheType.HEALTH;

                 return (
                   <button 
                    key={cat}
                    onClick={() => setActiveCategory(type)}
                    className={`hover:text-blue-600 transition py-2 border-b-2 ${activeCategory === type ? 'border-blue-600 text-blue-600' : 'border-transparent'}`}
                   >
                     {cat}
                   </button>
                 );
              })}
            </nav>

            <div className="flex items-center space-x-4">
              <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md hover:bg-blue-700 transition">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        
        {/* Top Ad Slot */}
        <div className="mb-6">
           <AdPlaceholder type="header" />
        </div>

        {/* Hero Section */}
        <section className="mb-12 text-center md:text-left md:flex md:items-center md:space-x-12">
          <div className="md:w-3/5">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight mb-4">
              Master Your <span className="text-blue-600">Profession.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              High-precision tools for Finance, Real Estate, Law, and Wellness. Make smarter choices with expert-tier calculators and AI advice.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Finance</span>
              <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Legal</span>
              <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Real Estate</span>
              <span className="bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Education</span>
            </div>
          </div>
          <div className="hidden md:block md:w-2/5">
             <div className="bg-gradient-to-br from-blue-600 to-indigo-800 p-8 rounded-3xl shadow-2xl transform rotate-2">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                   <div className="text-white text-[10px] uppercase tracking-widest font-bold mb-1">Stock Market Expert</div>
                   <div className="text-white text-xl font-bold mb-3 italic">"Mutual funds are the cornerstone of long-term wealth building."</div>
                   <p className="text-blue-50 text-xs opacity-80 leading-relaxed">Start with diversified portfolios to mitigate risk in volatile markets.</p>
                </div>
             </div>
          </div>
        </section>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Content Area */}
          <div className="lg:w-2/3 space-y-12">
            
            {/* Tools Carousel/Grid - Box Wise Design */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900">Professional Box Tools</h2>
                <div className="text-blue-600 text-sm font-bold cursor-pointer hidden md:block">Explore All &rarr;</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <CreditCardTool />
                <MortgageCalculator />
                <AutoInsuranceTool />
                <SoftwareTrainingTool />
                <DietPlanTool />
                <PersonalInjuryTool />
                <LifeInsuranceTool />
                <DebtConsolidationTool />
                <ForexCalculator />
                <EMICalculator />
                
                <NicheAITool 
                  title="Amex Travel Pro" 
                  icon="✈️" 
                  color="blue" 
                  topic="American Express Travel & Rewards" 
                  promptPlaceholder="Ask about Amex lounge access or transfer partners..."
                />
                <NicheAITool 
                  title="Village Medical Guide" 
                  icon="🏥" 
                  color="emerald" 
                  topic="Village Medical & Primary Care" 
                  promptPlaceholder="Inquire about primary care or Village Medical locations..."
                />
                <NicheAITool 
                  title="MBA Degree Expert" 
                  icon="🎓" 
                  color="indigo" 
                  topic="Online College Degrees & MBA Programs" 
                  promptPlaceholder="Which online MBA offers the best ROI for 2025?"
                />
                <BMICalculator />
              </div>
            </section>

            {/* AI Advisor Tool */}
            <AIConsultant topic={activeCategory === 'All' ? 'Financial & Legal' : activeCategory} />

            {/* Articles Feed */}
            <section id="articles" className="pt-4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900">High-CPC Guides</h2>
              </div>
              
              {/* Category Filter */}
              <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-hide no-scrollbar sticky top-[64px] bg-gray-50/90 backdrop-blur-sm z-30 py-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition shadow-sm ${
                      activeCategory === cat 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                {filteredArticles.length > 0 ? filteredArticles.map(article => (
                  <article key={article.id} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[10px] font-black text-blue-700 uppercase tracking-widest">
                          {article.category}
                        </span>
                      </div>
                      <div className="absolute bottom-4 right-4">
                        <span className="px-2 py-0.5 bg-green-500 rounded text-[9px] font-black text-white uppercase tracking-tighter shadow-lg">
                          {article.cpcValue}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-gray-500 text-xs mb-4 line-clamp-3 leading-relaxed flex-grow">
                        {article.excerpt}
                      </p>
                      <button className="flex items-center text-blue-600 font-bold text-[11px] uppercase tracking-widest mt-auto">
                        Read Guide
                        <svg className="w-3 h-3 ml-2 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                      </button>
                    </div>
                  </article>
                )) : (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-gray-400 font-medium italic">No resources found for this category yet.</p>
                  </div>
                )}
              </div>
            </section>
            
            <AdPlaceholder type="inline" />
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3 space-y-8">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-black text-gray-900 mb-4 uppercase text-[10px] tracking-[0.2em] text-blue-600">Quick Links</h4>
              <ul className="space-y-4">
                {[
                  'Personal Injury Lawyer Search', 
                  'Car Insurance Quotes', 
                  'Filing an FIR Online', 
                  'Online MBA Degrees', 
                  'Amex Platinum Travel', 
                  'Mortgage Refinance Rates',
                  'Debt Consolidation Help',
                  'Yoga & Mental Wellness'
                ].map(item => (
                  <li key={item} className="text-xs font-bold text-gray-600 hover:text-blue-600 cursor-pointer flex items-center group transition">
                    <span className="w-1.5 h-1.5 bg-blue-100 rounded-full mr-3 group-hover:bg-blue-600 transition"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <AdPlaceholder type="sidebar" />

            <div className="bg-slate-900 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600 rounded-full opacity-20 blur-3xl"></div>
              <h4 className="font-bold text-xl mb-4">Legal Consulting</h4>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">Our AI legal tools assist with personal injury cases, consumer rights, and FIR procedures across multiple jurisdictions.</p>
              <button 
                onClick={() => setActiveCategory(NicheType.LEGAL)}
                className="w-full bg-white text-slate-900 py-3 rounded-xl font-bold text-sm hover:bg-slate-100 transition"
              >
                Launch Legal Tools
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">F</div>
              <span className="text-2xl font-black tracking-tight">FinHub<span className="text-blue-600">Pro</span></span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 text-sm leading-relaxed">
              Professional high-CPC niche portal providing financial, legal, and health tools for global users. Expert advice at your fingertips.
            </p>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase text-[10px] tracking-widest text-gray-500">Categories</h5>
            <ul className="space-y-3 text-sm text-gray-400">
              {Object.values(NicheType).map(v => <li key={v} className="hover:text-white cursor-pointer transition">{v}</li>)}
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase text-[10px] tracking-widest text-gray-500">Support</h5>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Contact Experts</li>
              <li>Ad Solutions</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-xs">
          <p>&copy; 2024 FinHub Pro. All Rights Reserved. Not financial, legal, or medical advice.</p>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      {/* Mobile Sticky Ad */}
      <AdPlaceholder type="mobile-sticky" className="mb-[64px]" />
    </div>
  );
};

export default App;
