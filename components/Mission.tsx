
import React from 'react';

const Mission: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 text-center space-y-10">
      <div className="w-20 h-20 bg-indigo-500/20 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/10">
        <svg className="w-10 h-10 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      
      <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Our Mission</h2>
      
      <p className="text-xl sm:text-2xl text-indigo-100 leading-relaxed font-light">
        "To empower brands with <span className="text-white font-semibold">innovative eCommerce solutions</span> that deliver measurable growth, long-term success, and a strong digital presence."
      </p>

      <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
          <p className="text-3xl font-bold mb-1">Growth</p>
          <p className="text-sm opacity-60">Measurable metrics that matter</p>
        </div>
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
          <p className="text-3xl font-bold mb-1">Scale</p>
          <p className="text-sm opacity-60">Expand without limitations</p>
        </div>
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
          <p className="text-3xl font-bold mb-1">Success</p>
          <p className="text-sm opacity-60">Long-term brand dominance</p>
        </div>
      </div>
    </div>
  );
};

export default Mission;
