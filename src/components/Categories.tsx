import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export function Categories() {
  const categories = [
    { name: "Agriculture, Food & Beverage", img: "https://images.unsplash.com/photo-1595858603619-10657b98d2b0?q=80&w=400&auto=format&fit=crop" },
    { name: "Commercial Equipment", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=400&auto=format&fit=crop" },
    { name: "Arts, Crafts & Entertainment", img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=400&auto=format&fit=crop" },
    { name: "Apparel, Textiles & Fashion", img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=400&auto=format&fit=crop" },
    { name: "Jewelry, Watches & Accessories", img: "https://images.unsplash.com/photo-1515562141207-7a88cb7ce338?q=80&w=400&auto=format&fit=crop" },
    { name: "Packaging, Printing", img: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=400&auto=format&fit=crop" },
    { name: "Transportation & Automotive", img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=400&auto=format&fit=crop" },
    { name: "Energy & Power", img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=400&auto=format&fit=crop" },
    { name: "Metals, Minerals & Alloys", img: "https://images.unsplash.com/photo-1535813547-99c456a41d4a?q=80&w=400&auto=format&fit=crop" },
    { name: "Beauty, Personal Care & Health", img: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?q=80&w=400&auto=format&fit=crop" },
    { name: "Industrial Machinery", img: "https://images.unsplash.com/photo-1580983218765-f663cbab6409?q=80&w=400&auto=format&fit=crop" },
    { name: "Electronics & Communication", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop" },
    { name: "Construction & Real Estate", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=400&auto=format&fit=crop" },
    { name: "Home, Furniture & Living", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400&auto=format&fit=crop" },
    { name: "Pet Supplies", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=400&auto=format&fit=crop" },
    { name: "Sports & Entertainment", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=400&auto=format&fit=crop" },
    { name: "Tools & Instruments", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=400&auto=format&fit=crop" },
    { name: "Security & Environmental", img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=400&auto=format&fit=crop" },
    { name: "Chemicals", img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=400&auto=format&fit=crop" }
  ];

  return (
    <section className="w-full bg-white pt-10 pb-12 border-b border-gray-100">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header matching Freshdi */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-gray-100 pb-4">
          <div className="flex items-baseline gap-3">
            <h2 className="text-xl font-bold text-gray-900">
              Top Categories of the Month
            </h2>
            <span className="text-[13px] text-gray-500 hidden md:inline">
              Most searched product categories by global buyers.
            </span>
          </div>
          <Link href="#" className="flex items-center text-[13px] text-gray-500 hover:text-[var(--color-primary)] transition-colors shrink-0">
            View more
            <ChevronRight className="w-4 h-4 ml-0.5" />
          </Link>
        </div>

        {/* Circular Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-x-2 gap-y-8">
          {categories.map((cat, idx) => (
            <Link key={idx} href="#" className="flex flex-col items-center text-center group cursor-pointer px-1">
              {/* Premium Circular Container */}
              <div className="w-[88px] h-[88px] rounded-full bg-gray-50 flex items-center justify-center mb-3 overflow-hidden border border-gray-100 group-hover:border-[var(--color-primary)]/50 group-hover:shadow-[0_4px_12px_rgba(255,106,0,0.15)] transition-all duration-300 relative">
                <Image 
                  src={cat.img}
                  alt={cat.name}
                  fill
                  sizes="88px"
                  className="object-cover group-hover:scale-110 transition-transform duration-500 mix-blend-multiply opacity-90 group-hover:opacity-100"
                />
              </div>
              
              {/* Category Name */}
              <span className="text-[12px] font-medium text-gray-600 leading-[1.3] group-hover:text-[var(--color-primary)] transition-colors max-w-[100px] mx-auto">
                {cat.name}
              </span>
            </Link>
          ))}
          
          {/* View All */}
          <Link href="#" className="flex flex-col items-center text-center group cursor-pointer px-1">
            <div className="w-[88px] h-[88px] rounded-full bg-gray-50 flex items-center justify-center mb-3 border border-gray-100 group-hover:border-[var(--color-primary)]/50 group-hover:shadow-[0_4px_12px_rgba(255,106,0,0.15)] transition-all duration-300 group-hover:bg-orange-50/50">
              <div className="grid grid-cols-2 gap-1 opacity-40 group-hover:opacity-100 group-hover:text-[var(--color-primary)] transition-all">
                <div className="w-2.5 h-2.5 border-2 border-current rounded-sm"></div>
                <div className="w-2.5 h-2.5 border-2 border-current rounded-sm"></div>
                <div className="w-2.5 h-2.5 border-2 border-current rounded-sm"></div>
                <div className="w-2.5 h-2.5 border-2 border-current rounded-sm"></div>
              </div>
            </div>
            <span className="text-[12px] font-medium text-gray-600 leading-[1.3] group-hover:text-[var(--color-primary)] transition-colors max-w-[100px] mx-auto">
              View All
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
