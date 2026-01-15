
import React from 'react';

const benefits = [
  {
    title: "Results-focused strategies",
    description: "We don't just guess; we use proven frameworks to ensure every dollar spent returns maximum value."
  },
  {
    title: "Experienced team",
    description: "Deep market insights from handling hundreds of successful eCommerce launches across diverse niches."
  },
  {
    title: "Transparent processes",
    description: "Clear communication and real-time reporting so you always know exactly what's happening."
  },
  {
    title: "Scalable solutions",
    description: "From startups to growing brands, our systems adapt as your business expands."
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div>
            <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-2">Why Gujjar Retails?</h2>
            <p className="text-4xl font-extrabold text-slate-900 leading-tight">
              We don’t just build stores — <br />
              <span className="text-indigo-600">we build businesses.</span>
            </p>
          </div>

          <div className="grid gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">{benefit.title}</h4>
                  <p className="text-slate-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img src="https://picsum.photos/seed/shop1/400/500" className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="Service 1" />
              <img src="https://picsum.photos/seed/shop2/400/400" className="rounded-2xl shadow-lg w-full h-48 object-cover" alt="Service 2" />
            </div>
            <div className="space-y-4 pt-12">
              <img src="https://picsum.photos/seed/shop3/400/400" className="rounded-2xl shadow-lg w-full h-48 object-cover" alt="Service 3" />
              <img src="https://picsum.photos/seed/shop4/400/500" className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="Service 4" />
            </div>
          </div>
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-50 blur-3xl opacity-50 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
