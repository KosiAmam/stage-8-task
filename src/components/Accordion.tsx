import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../types/types';

interface AccordionItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  variant?: 'minimal' | 'boxed';
}

const AccordionItem: React.FC<AccordionItemProps> = ({ item, isOpen, onToggle, variant = 'boxed' }) => {
  return (
    <div 
      className={`
        overflow-hidden transition-all duration-300
        ${variant === 'boxed' 
          ? 'bg-white border border-[#eaeaea] rounded-[14px]' 
          : 'border-b border-gray-100 last:border-0'
        }
      `}
    >
      <button
        onClick={onToggle}
        className={`
          w-full flex items-center justify-between text-left focus:outline-none group
          ${variant === 'boxed' ? 'px-6 py-5' : 'py-4'}
        `}
      >
        <span className={`font-medium text-primary ${variant === 'boxed' ? 'text-[18px]' : 'text-base'}`}>
          {item.question}
        </span>
        <span 
          className={`
            shrink-0 ml-4 text-gray-400 transition-transform duration-300
            ${isOpen ? 'rotate-180 text-primary' : ''}
          `}
        >
          <ChevronDown size={20} />
        </span>
      </button>
      
      <div 
        className={`
          transition-all duration-300 ease-in-out overflow-hidden
          ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <div className={`${variant === 'boxed' ? 'px-6 pb-6 pt-0' : 'pb-4'} text-[16px] leading-relaxed text-gray-600`}>
          {item.answer}
        </div>
      </div>
    </div>
  );
};

interface AccordionProps {
  items: FaqItem[];
  variant?: 'minimal' | 'boxed';
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ items, variant = 'boxed', allowMultiple = false }) => {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const handleToggle = (index: number) => {
    if (allowMultiple) {
      setOpenIndices(prev => 
        prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
      );
    } else {
      setOpenIndices(prev => prev.includes(index) ? [] : [index]);
    }
  };

  return (
    <div className={`flex flex-col ${variant === 'boxed' ? 'gap-5' : 'gap-0'}`}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          item={item}
          isOpen={openIndices.includes(index)}
          onToggle={() => handleToggle(index)}
          variant={variant}
        />
      ))}
    </div>
  );
};