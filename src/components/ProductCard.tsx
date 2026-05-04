"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Star } from "lucide-react";
import Image from "next/image";

export interface Product {
  id: string;
  title: string;
  priceRange: string;
  moq: string;
  supplierName: string;
  country: string;
  countryCode: string; // e.g., "us", "vn" for flag icons
  verified: boolean;
  rating: number; // 1.0 to 5.0
  imageUrl: string;
  tags: string[];
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group flex flex-col bg-white rounded-xl border border-gray-200 hover:border-[var(--color-primary)] hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Contact Supplier Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
          <button className="bg-white text-gray-900 font-semibold py-2 px-6 rounded-full text-sm shadow-md hover:bg-gray-50 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            Contact Supplier
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Price First */}
        <div className="text-lg sm:text-xl font-bold text-gray-900 mb-1 leading-tight">
          {product.priceRange}
        </div>
        
        {/* Title (Max 2 lines) */}
        <h3 className="text-xs sm:text-sm font-medium text-gray-700 line-clamp-2 mb-2 min-h-[32px] sm:min-h-[40px] leading-relaxed">
          {product.title}
        </h3>
        
        {/* MOQ */}
        <div className="text-xs text-gray-500 mb-4">
          Min. order: <span className="text-gray-900">{product.moq}</span>
        </div>

        {/* Divider */}
        <div className="mt-auto border-t border-gray-100 pt-3 flex flex-col gap-2">
          {/* Supplier Name & Flag */}
          <div className="flex items-center gap-1.5">
            <Image 
              src={`https://flagcdn.com/w20/${product.countryCode}.png`} 
              alt={product.country}
              width={20}
              height={15}
              className="shadow-sm rounded-sm"
            />
            <span className="text-xs font-semibold text-gray-800 line-clamp-1 hover:text-[var(--color-primary)] transition-colors">
              {product.supplierName}
            </span>
            {product.verified && (
              <BadgeCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            )}
          </div>
          
          {/* Trust Rating */}
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span className="text-xs font-bold text-gray-700">{product.rating.toFixed(1)}</span>
            <span className="text-xs text-gray-400 ml-1">Supplier Rating</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
