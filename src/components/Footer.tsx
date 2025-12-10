import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../utils/constants';
import { Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section */}
        <div className="py-10 flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Logo */}
          <div className="shrink-0">
             <Link to="/" className="flex items-center gap-2 text-primary">
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 22V12L10 8L16 12L22 8L28 12V22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-lg font-bold tracking-tight">Mottars</span>
              </Link>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link}
                to={link === 'FAQ' ? '/faq' : '/'}
                className="text-sm text-gray-500 hover:text-primary transition-colors font-medium"
                aria-label={`Navigate to ${link}`}
              >
                {link}
              </Link>
            ))}
          </nav>

          {/* Social & Scroll Top */}
          <div className="flex items-center gap-4">
            {[
              { Icon: Instagram, label: 'Instagram' },
              { Icon: Twitter, label: 'Twitter' },
              { Icon: Facebook, label: 'Facebook' }
            ].map(({ Icon, label }, idx) => (
              <a
                key={idx}
                href="#"
                className="w-9 h-9 flex items-center justify-center bg-[#f4f4f4] rounded-full text-primary hover:bg-gray-200 transition-colors"
                aria-label={label}
              >
                <Icon size={18} strokeWidth={2} />
              </a>
            ))}
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-gray-100 py-8 flex flex-col-reverse sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
           <p>© 2025 Mottars. All rights reserved.</p>
           <button 
            onClick={scrollToTop}
            className="sm:hidden w-10 h-10 bg-black text-white rounded-full flex items-center justify-center mb-4"
            aria-label="Scroll to top"
           >
             <ArrowUp size={20} />
           </button>
        </div>
      </div>
    </footer>
  );
};