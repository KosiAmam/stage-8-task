import React from 'react';
import { Accordion } from '../components/Accordion';
import { FAQ_ITEMS } from '../utils/constants';

export const FaqPage: React.FC = () => {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[900px] py-[60px] pb-20">
        
        {/* Header Section */}
        <div className="text-center mb-12 px-4">
          <h1 className="text-4xl font-bold text-primary mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            All answers to common questions about buying, inspecting, reselling, and payments.
          </p>
        </div>

        {/* FAQ List */}
        <div className="px-4">
          <Accordion items={FAQ_ITEMS} variant="boxed" />
        </div>

        {/* Bottom CTA / Contact hint */}
        <div className="mt-16 text-center text-gray-500">
          <p>Still have questions?</p>
          <a href="#" className="font-semibold text-primary underline mt-2 inline-block">Contact Support</a>
        </div>
      </div>
    </div>
  );
};