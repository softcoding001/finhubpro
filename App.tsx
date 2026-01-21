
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
                 const typeKey = cat.toUpperCase().replace(' ', '_');
                 const type = NicheType[typeKey as keyof typeof NicheType];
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
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-xs font-bold hover:bg-gray-200 transition hidden md:block">
                Log In
              </button>
              <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md hover:bg-blue-700 transition">
                Free Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        
        {/* Top Ad Slot */}
        <AdPlaceholder type="header" />

        {/* Hero Section */}
        <section className="mb-12 text-center md:text-left md:flex md:items-center md:space-x-12">
          <div className="md:w-3/5">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight mb-4">
              Premium <span className="text-blue-600">Decision Hub.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              High-precision tools for Finance, Real Estate, Law, and Wellness. Make smarter choices with AI-powered expert insights and pro calculators.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Calculators</span>
              <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Legal Guides</span>
              <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Real Estate</span>
              <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Health AI</span>
            </div>
          </div>
          <div className="hidden md:block md:w-2/5">
             <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-8 rounded-3xl shadow-2xl transform rotate-2 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 relative z-10">
                   <div className="text-white text-[10px] uppercase tracking-widest font-bold mb-1">Stock Market Tips</div>
                   <div className="text-white text-2xl font-bold mb-4">Mastering Mutual Funds</div>
                   <p className="text-blue-50 text-sm opacity-80 leading-relaxed">Diversified portfolios tend to outperform individual stocks over a 10-year horizon. Start your wealth journey today.</p>
                </div>
             </div>
          </div>
        </section>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Content Area */}
          <div className="lg:w-2/3 space-y-12">
            
            {/* Tools Carousel/Grid */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black text-gray-900">Professional Tools</h2>
                <div className="text-blue-600 text-sm font-bold cursor-pointer hidden md:block">Explore 20+ Free Tools &rarr;</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CreditCardTool />
                <AutoInsuranceTool />
                <MortgageCalculator />
                <PersonalInjuryTool />
                <LifeInsuranceTool />
                <DebtConsolidationTool />
                <ForexCalculator />
                <EMICalculator />
                
                <NicheAITool 
                  title="Amex Travel Expert" 
                  icon="✈️" 
                  color="blue" 
                  topic="American Express Travel & Rewards" 
                  promptPlaceholder="Ask about Amex lounge access or point transfers..."
                />
                <NicheAITool 
                  title="Village Medical Health" 
                  icon="🏥" 
                  color="emerald" 
                  topic="Village Medical & Primary Care" 
                  promptPlaceholder="Inquire about Village Medical services or primary care..."
                />
                <NicheAITool 
                  title="Online MBA Advisor" 
                  icon="🎓" 
                  color="indigo" 
                  topic="Online College Degrees & MBA" 
                  promptPlaceholder="Which online MBA is right for my career goals?"
                />
                <BMICalculator />
              </div>
            </section>

            {/* AI Advisor Tool */}
            <AIConsultant topic={activeCategory === 'All' ? 'Financial, Legal & Medical' : activeCategory} />

            {/* Articles Feed */}
            <section id="articles" className="pt-4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900">Featured Guides</h2>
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
                  <article key={article.id} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                    <div className="relative h-56 overflow-hidden">
                      <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[10px] font-black text-blue-700 uppercase tracking-widest">
                          {article.category}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-green-500 rounded-full text-[10px] font-black text-white uppercase tracking-widest shadow-lg">
                          {article.cpcValue} CPC
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                        {article.excerpt}
                      </p>
                      <button className="flex items-center text-blue-600 font-bold text-sm mt-auto">
                        Read Full Resource
                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                      </button>
                    </div>
                  </article>
                )) : (
                  <div className="col-span-full py-20 text-center">
                    <div className="text-4xl mb-4">📭</div>
                    <p className="text-gray-400 font-medium italic">No articles found in this category. Try switching categories.</p>
                  </div>
                )}
              </div>
            </section>
            
            <AdPlaceholder type="inline" />
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3 space-y-8">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-black text-gray-900 mb-4 uppercase text-[10px] tracking-[0.2em] text-blue-600">Popular Inquiries</h4>
              <ul className="space-y-4">
                {[
                  'Personal Injury Attorney Near Me', 
                  'Amex Platinum Travel Benefits', 
                  'Low Interest Debt Consolidation', 
                  'Auto Insurance Quotes Comparison', 
                  'Best Life Insurance for Seniors', 
                  'Village Medical Locations',
                  'Mortgage Refinance Rates 2024',
                  'Filing an FIR Online Procedure'
                ].map(item => (
                  <li key={item} className="flex items-center justify-between text-xs font-bold text-gray-600 hover:text-blue-600 cursor-pointer p-2 rounded-lg hover:bg-blue-50 transition border-b border-gray-50 last:border-0">
                    <span className="truncate mr-2">{item}</span>
                    <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                  </li>
                ))}
              </ul>
            </div>

            <AdPlaceholder type="sidebar" />

            <div className="bg-indigo-900 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 opacity-10 -mr-8 -mt-8">
                 <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
               </div>
              <h4 className="font-bold text-xl mb-3">Legal Consultation</h4>
              <p className="text-sm text-indigo-100 mb-6 leading-relaxed opacity-90">Our AI legal engine is trained in US and International law. Get instant guidance on personal injury, FIR filing, and consumer rights.</p>
              <button 
                onClick={() => setActiveCategory(NicheType.LEGAL)}
                className="w-full bg-white text-indigo-900 py-3 rounded-xl font-bold text-sm shadow-lg hover:bg-indigo-50 transition active:scale-95"
              >
                Access Legal Tools
              </button>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-teal-100 shadow-sm">
              <h4 className="font-bold text-teal-800 mb-4">Real Estate Hot Deals</h4>
              <p className="text-xs text-gray-500 mb-4">Connect with mortgage refinance experts and property investment advisors.</p>
              <div className="space-y-3">
                <div className="p-3 bg-teal-50 rounded-xl border border-teal-100">
                   <div className="text-[10px] font-black text-teal-600 uppercase">Featured</div>
                   <div className="text-sm font-bold text-teal-900">30-Year Fixed at 6.2%</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12 py-16 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">F</div>
              <span className="text-2xl font-black tracking-tight">FinHub<span className="text-blue-600">Pro</span></span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 text-sm leading-relaxed">
              The ultimate high-CPC professional portal. Providing the tools and knowledge you need to master your finances, health, and legal status in a complex world.
            </p>
            <div className="flex space-x-4">
              {['Twitter', 'LinkedIn', 'YouTube'].map(social => (
                <div key={social} className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transition cursor-pointer">
                  <span className="text-[10px] font-bold uppercase">{social[0]}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase text-[10px] tracking-[0.2em] text-gray-500">Legal & Finance</h5>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-500 transition">Personal Injury Attorney</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Debt Consolidation</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Amex Travel Guide</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Forex Positions</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Mutual Funds Tips</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 uppercase text-[10px] tracking-[0.2em] text-gray-500">Real Estate & Health</h5>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-500 transition">Mortgage Refinance</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Property Investment</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Village Medical Care</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Ayurvedic Wellness</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Online MBA Degrees</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-xs pb-24 lg:pb-8">
          <p>&copy; 2024 FinHub Pro. All Rights Reserved. </p>
          <p className="mt-4 max-w-2xl mx-auto opacity-50">Disclaimer: Information provided is for educational purposes. We do not provide financial, legal, or medical advice. Consult with a certified professional before making decisions. Not affiliated with American Express, Village Medical, or Panem.</p>
        </div>
      </footer>

      {/* Mobile Sticky Navigation */}
      <MobileBottomNav activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      {/* Mobile Sticky Ad */}
      <AdPlaceholder type="mobile-sticky" className="mb-[64px]" />
    </div>
  );
};

export default App;
