
import React from 'react';
import { SectionId } from '../types';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-indigo-100/50 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-blue-100/50 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Accelerate Your Sales
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1]">
            Your Partner in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">Smarter</span> eCommerce Growth
          </h1>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            At Gujjar Retails, we help businesses grow, scale, and succeed in the digital marketplace. 
            Complete solutions designed to drive sales and build strong brands.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href={`#${SectionId.Contact}`}
              className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Your Growth Journey
            </a>
            <a
              href={`#${SectionId.Services}`}
              className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
            >
              Explore Services
            </a>
          </div>

          <div className="pt-4 flex items-center justify-center lg:justify-start gap-8 opacity-60">
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-2xl font-bold text-slate-900">500+</span>
              <span className="text-xs uppercase font-semibold text-slate-500">Stores Managed</span>
            </div>
            <div className="w-px h-8 bg-slate-300"></div>
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-2xl font-bold text-slate-900">10M+</span>
              <span className="text-xs uppercase font-semibold text-slate-500">Sales Generated</span>
            </div>
            <div className="w-px h-8 bg-slate-300"></div>
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-2xl font-bold text-slate-900">98%</span>
              <span className="text-xs uppercase font-semibold text-slate-500">Client Success</span>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-blue-500 rounded-3xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity"></div>
          <img
            src="https://picsum.photos/seed/retail/800/600"
            alt="eCommerce Growth Visualization"
            className="relative w-full rounded-2xl shadow-2xl z-10"
          />
          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Daily Revenue</p>
                <p className="text-xl font-bold text-slate-900">+142% Growth</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
