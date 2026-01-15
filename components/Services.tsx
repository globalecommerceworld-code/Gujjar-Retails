
import React from 'react';

const services = [
  {
    title: 'eCommerce Store Setup & Management',
    description: 'Professional setup and management for platforms like Shopify, WooCommerce, and marketplaces.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    color: 'bg-blue-500',
  },
  {
    title: 'Product Listing & Optimization',
    description: 'High-quality listings, keyword optimization, and content that converts visitors into customers.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    color: 'bg-indigo-500',
  },
  {
    title: 'Order & Inventory Management',
    description: 'Smooth operations, accurate stock control, and timely order processing.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    color: 'bg-purple-500',
  },
  {
    title: 'Digital Marketing & Growth',
    description: 'Paid ads, social media marketing, and data-driven strategies to increase traffic and sales.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    color: 'bg-pink-500',
  },
  {
    title: 'Customer Support Solutions',
    description: 'Reliable support systems that enhance customer satisfaction and brand trust.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    color: 'bg-orange-500',
  }
];

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Our Expertise</h2>
        <p className="text-4xl font-extrabold text-slate-900 sm:text-5xl">What We Do</p>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          We offer end-to-end eCommerce services that turn ideas into profitable online businesses.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="group p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300"
          >
            <div className={`w-14 h-14 ${service.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
              {service.title}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}

        {/* Call to Action card */}
        <div className="p-8 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl text-white flex flex-col justify-between items-start shadow-xl">
          <div>
            <h3 className="text-2xl font-bold mb-4">Ready for the next level?</h3>
            <p className="opacity-90 leading-relaxed mb-6">
              Let's build a strategy that works specifically for your brand niche.
            </p>
          </div>
          <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors">
            Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
