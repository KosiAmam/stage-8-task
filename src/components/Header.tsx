import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 text-primary">
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 22V12L10 8L16 12L22 8L28 12V22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="text-xl font-bold tracking-tight">Mottars</span>
  </Link>
);

export const Header: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Buy' | 'Rent' | 'Sell'>('Buy');

  const tabs = ['Buy', 'Rent', 'Sell'] as const;

  return (
    <header className="sticky top-0 z-50 h-[76px] bg-white border-b border-gray-100 w-full flex items-center justify-center px-4 sm:px-8 transition-all">
      <div className="w-full max-w-7xl flex items-center justify-between">
        
        {/* Left: Logo */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Center: Switcher (Hidden on small mobile, visible on sm+) */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2">
          <div className="h-11 p-1 bg-white rounded-[30px] flex items-center gap-1 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  px-6 h-full rounded-[26px] text-sm transition-all duration-200 ease-out
                  ${activeTab === tab 
                    ? 'bg-white text-primary font-semibold shadow-sm border border-gray-100' 
                    : 'bg-transparent text-[#2d2d2d] text-opacity-70 hover:text-opacity-100 font-medium'
                  }
                `}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-6">
          <Link to="/faq" className="hidden sm:block text-sm font-medium text-primary hover:opacity-70 transition-opacity">
            FAQ
          </Link>
          <button className="hidden sm:block text-sm font-medium text-primary hover:opacity-70 transition-opacity">
            Log in
          </button>
          <button className="bg-primary text-white text-sm font-semibold rounded-[30px] px-5 py-2.5 hover:bg-gray-800 transition-colors">
            Get a deal
          </button>
        </div>

      </div>
    </header>
  );
};