
import React from 'react';
import { SectionId } from '../types';

interface HeaderProps {
  activeSection: SectionId;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const navItems = [
    { label: 'Home', id: SectionId.Home },
    { label: 'Services', id: SectionId.Services },
    { label: 'Why Us', id: SectionId.WhyUs },
    { label: 'Contact', id: SectionId.Contact },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">G</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 hidden sm:block">Gujjar Retails</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`text-sm font-medium transition-colors hover:text-indigo-600 ${
                activeSection === item.id ? 'text-indigo-600' : 'text-slate-600'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`#${SectionId.Contact}`}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg"
          >
            Get Started
          </a>
        </nav>

        {/* Mobile menu could be added here, but for this demo keeping it simple */}
        <button className="md:hidden p-2 text-slate-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
