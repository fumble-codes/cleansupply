"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { ProductGrid } from "@/components/ProductGrid";
import { Product } from "@/components/ProductCard";
import { Footer } from "@/components/Footer";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Premium Grade Aluminum Scrap 6063 - Industrial Use",
    priceRange: "$1,800 - $2,100 / Ton",
    moq: "25 Tons",
    supplierName: "MetalCorp Global Ltd.",
    country: "United States",
    countryCode: "us",
    verified: true,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=800&auto=format&fit=crop",
    tags: ["aluminum scrap", "metal"],
  },
  {
    id: "2",
    title: "Raw Cashew Nuts in Shell (W240) - Direct Farm Sourced",
    priceRange: "$800 - $1,100 / Ton",
    moq: "18 Tons",
    supplierName: "AgriTrade Ventures",
    country: "Vietnam",
    countryCode: "vn",
    verified: true,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1599818815124-762283ad56db?q=80&w=800&auto=format&fit=crop",
    tags: ["cashew nuts", "agriculture", "food"],
  },
  {
    id: "3",
    title: "Grade A Frozen Chicken Paws - Halal Certified",
    priceRange: "$1,200 - $1,500 / Ton",
    moq: "27 Tons",
    supplierName: "Prime Meats Export",
    country: "Brazil",
    countryCode: "br",
    verified: true,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop",
    tags: ["frozen chicken", "meat", "poultry"],
  },
  {
    id: "4",
    title: "Copper Wire Scrap 99.9% Purity (Millberry)",
    priceRange: "$7,500 - $8,200 / Ton",
    moq: "20 Tons",
    supplierName: "Eurasia Resources",
    country: "Germany",
    countryCode: "de",
    verified: true,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=800&auto=format&fit=crop",
    tags: ["copper wire", "metal", "scrap"],
  },
  {
    id: "5",
    title: "Granular Urea 46% Nitrogen Fertilizer - Bulk Shipment",
    priceRange: "$300 - $350 / Ton",
    moq: "500 Tons",
    supplierName: "AgroChem International",
    country: "Qatar",
    countryCode: "qa",
    verified: true,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800&auto=format&fit=crop",
    tags: ["urea 46%", "fertilizer", "chemicals"],
  },
  {
    id: "6",
    title: "Organic Arabica Coffee Beans - High Altitude Grown",
    priceRange: "$4,000 - $4,500 / Ton",
    moq: "10 Tons",
    supplierName: "Andes Coffee Co.",
    country: "Colombia",
    countryCode: "co",
    verified: true,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=800&auto=format&fit=crop",
    tags: ["coffee beans", "agriculture", "beverage"],
  },
  {
    id: "7",
    title: "Refined Sunflower Oil 1L PET Bottles - Cooking Grade",
    priceRange: "$1.20 - $1.50 / Liter",
    moq: "1x20ft Container",
    supplierName: "SunGold Oils LLC",
    country: "Ukraine",
    countryCode: "ua",
    verified: true,
    rating: 4.4,
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=800&auto=format&fit=crop",
    tags: ["sunflower oil", "food", "cooking oil"],
  },
  {
    id: "8",
    title: "Lithium-Ion Battery Cells 18650 3200mAh 3.7V",
    priceRange: "$1.80 - $2.20 / Piece",
    moq: "10,000 Pieces",
    supplierName: "Shenzhen Energy Tech",
    country: "China",
    countryCode: "cn",
    verified: true,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1620286826507-690226316279?q=80&w=800&auto=format&fit=crop",
    tags: ["battery", "electronics", "components"],
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return MOCK_PRODUCTS;
    const lowerQuery = searchQuery.toLowerCase();
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(lowerQuery) ||
        p.tags.some((tag) => tag.includes(lowerQuery)) ||
        p.supplierName.toLowerCase().includes(lowerQuery) ||
        p.country.toLowerCase().includes(lowerQuery)
    );
  }, [searchQuery]);

  const handleTagClick = (tag: string) => {
    setSearchQuery(tag);
  };

  return (
    <main className="min-h-screen flex flex-col w-full bg-[#F7F8FA]">
      <Navbar />
      
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onTagClick={handleTagClick}
      />
      
      <Categories />

      <section className="flex-1 w-full mt-4">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-none">
              {searchQuery ? "Search Results" : "Top Products"}
            </h2>
            <div className="text-sm font-medium text-gray-500">
              {filteredProducts.length} items found
            </div>
          </div>
          
          <ProductGrid products={filteredProducts} />
        </div>
      </section>

      <Footer />
    </main>
  );
}
