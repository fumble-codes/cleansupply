"use client";

import { Search } from "lucide-react";
import Image from "next/image";

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onTagClick: (tag: string) => void;
}

export function Hero({ searchQuery, setSearchQuery, onTagClick }: HeroProps) {
  const popularTags = [
    "Aluminum Scrap", "Raw Cashew Nut", "Lentils", "White Peppercorn", 
    "Sesame Seeds", "Milk Powder", "Black Pepper"
  ];

  return (
    <div className="relative w-full h-[500px] lg:h-[600px] bg-gray-900 overflow-hidden">
      {/* Premium Bright Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1586528116311-ad8ed7c80a30?ixlib=rb-4.0.3&auto=format&fit=crop&w=2500&q=80"
        alt="B2B Marketplace Background"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center z-0"
      />
      
      {/* Subtle Gradient to ensure text readability without looking muddy */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-transparent" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="flex flex-col lg:flex-row justify-between items-center w-full gap-8">
          
          {/* Left Column: Search & Action */}
          <div className="w-full lg:w-3/5 max-w-4xl pt-8 lg:pt-0">
            <h1 className="text-4xl md:text-5xl lg:text-[64px] font-extrabold text-white mb-10 tracking-tight leading-[1.1]">
              Leading Global <br />B2B Marketplace
            </h1>
            
            {/* Search Bar Group */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-[850px] mb-8">
              <div className="flex-1 bg-white rounded-lg flex items-center px-5 h-[60px] w-full shadow-lg">
                <Search className="w-6 h-6 text-gray-400 mr-3 shrink-0" />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  className="w-full h-full bg-transparent text-gray-900 text-lg outline-none placeholder:text-gray-400"
                />
              </div>
              
              <div className="flex gap-3 w-full sm:w-auto h-[60px] shrink-0">
                <button className="flex-1 sm:flex-none px-8 bg-white hover:bg-gray-50 text-[var(--color-primary)] text-lg font-bold rounded-lg shadow-lg transition-colors">
                  Find Suppliers
                </button>
                <button className="flex-1 sm:flex-none px-8 bg-white hover:bg-gray-50 text-[var(--color-primary)] text-lg font-bold rounded-lg shadow-lg transition-colors hidden md:block">
                  Find Buyers
                </button>
              </div>
            </div>

            {/* Popular Tags */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[15px] text-white font-semibold mr-2 drop-shadow-md">Popular now:</span>
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => onTagClick(tag)}
                  className="px-5 py-1.5 rounded-full border border-white/40 hover:border-white text-white text-[13px] font-medium transition-colors bg-black/20 backdrop-blur-sm"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Floating Stats (Pristine typography over the image) */}
          <div className="hidden lg:grid grid-cols-2 gap-x-16 gap-y-12 pl-12">
            <div>
              <div className="text-4xl font-black text-white mb-2 drop-shadow-lg">30M+</div>
              <div className="text-[15px] text-gray-100 font-bold tracking-wide drop-shadow-md">Suppliers</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white mb-2 drop-shadow-lg">20M+</div>
              <div className="text-[15px] text-gray-100 font-bold tracking-wide drop-shadow-md">Global Buyers</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white mb-2 drop-shadow-lg">50,000+</div>
              <div className="text-[15px] text-gray-100 font-bold tracking-wide drop-shadow-md">Daily Buying Requests</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white mb-2 drop-shadow-lg">200+</div>
              <div className="text-[15px] text-gray-100 font-bold tracking-wide drop-shadow-md">Countries & Regions</div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
