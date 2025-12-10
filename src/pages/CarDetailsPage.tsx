import React from 'react';

const CarHero = () => (
  <div className="w-full mb-12 mt-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-gray-100 rounded-[28px] h-[300px] md:h-[450px] overflow-hidden relative group">
        <img 
          src="https://picsum.photos/800/600" 
          alt="Car" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col justify-center space-y-6">
        <div>
          <span className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold uppercase tracking-wide text-gray-500 mb-3">
            Available Now
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-2">Tesla Model 3</h1>
          <p className="text-xl text-gray-500">Long Range AWD • 2023</p>
        </div>
        
        <div className="text-3xl font-bold">$32,500</div>
        
        <div className="flex gap-4 pt-4">
          <button className="flex-1 bg-primary text-white font-semibold rounded-[28px] h-14 hover:bg-gray-800 transition-colors">
            Buy Now
          </button>
          <button className="flex-1 bg-white border border-gray-200 text-primary font-semibold rounded-[28px] h-14 hover:bg-gray-50 transition-colors">
            Message Dealer
          </button>
        </div>

        <div className="pt-6 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-gray-400 uppercase">Mileage</p>
              <p className="font-semibold">12k mi</p>
            </div>
             <div>
              <p className="text-xs text-gray-400 uppercase">Range</p>
              <p className="font-semibold">333 mi</p>
            </div>
             <div>
              <p className="text-xs text-gray-400 uppercase">Speed</p>
              <p className="font-semibold">0-60 in 4.2s</p>
            </div>
        </div>
      </div>
    </div>
  </div>
);

export const CarDetailsPage: React.FC = () => {
  return (
    <div className="pb-16">
      <CarHero />
      
      {/* Specs Placeholder Section */}
      <section className="py-12 border-t border-gray-100">
        <h2 className="text-2xl font-bold mb-6">Vehicle Specifications</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => (
             <div key={i} className="bg-gray-50 p-6 rounded-3xl">
                <div className="w-8 h-8 bg-gray-200 rounded-full mb-3"></div>
                <div className="h-4 w-20 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 w-12 bg-gray-200 rounded"></div>
             </div>
          ))}
        </div>
      </section>
    </div>
  );
};