"use client";

import { useState, useEffect } from "react";
import { Search, ChevronDown, ClipboardEdit, User, Store, List, Menu, X } from "lucide-react";
import Link from "next/link";

function Tooltip({ children, text = "full UX coming soon" }: { children: React.ReactNode; text?: string }) {
  return (
    <span className="tooltip-wrapper relative inline-flex">
      {children}
      <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1 bg-gray-900 text-white text-xs rounded opacity-0 [.tooltip-wrapper:hover>&]:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
        {text}
      </span>
    </span>
  );
}

function Dropdown({ trigger, items, onSelect }: { trigger: string; items: string[]; onSelect: (item: string) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 bg-gray-50 hover:bg-gray-100 px-4 py-2 text-gray-700 font-medium border-r border-gray-200 transition-colors shrink-0 outline-none h-full"
      >
        {trigger}
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)}></div>
          <div className="absolute left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 min-w-[180px]">
            {items.map((item) => (
              <div
                key={item}
                onClick={() => { onSelect(item); setOpen(false); }}
                className="px-4 py-2 text-[15px] text-gray-700 hover:bg-gray-50 hover:text-[var(--color-primary)] cursor-pointer transition-colors"
              >
                {item}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function Navbar() {
  const [searchMode, setSearchMode] = useState("Find Suppliers");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  // Close mobile overlays when screen resizes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
        setMobileSearchOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [mobileMenuOpen]);

  return (
    <header className="w-full bg-white flex flex-col relative z-50">
      {/* Top Tier: Main Actions & Search */}
      <div className="border-b border-gray-100">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] md:h-[88px] flex items-center justify-between gap-4 md:gap-8">

          {/* Logo & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              className="md:hidden p-1 -ml-1 text-gray-900 hover:text-[var(--color-primary)] transition-colors outline-none"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="flex items-center gap-1">
              <span className="text-2xl md:text-3xl font-black tracking-tighter text-gray-900">
                CLEAN<span className="text-[var(--color-primary)]">SUPPLY</span>
              </span>
            </Link>
          </div>

          {/* Central Search Bar (Desktop) */}
          <div className="flex-1 max-w-4xl hidden md:flex items-center">
            <div className="flex w-full rounded-md border-2 border-[var(--color-primary)] bg-white transition-shadow focus-within:ring-4 focus-within:ring-[var(--color-primary)]/10 h-[44px]">
              <Dropdown
                trigger={searchMode}
                items={["Find Suppliers", "Find Buyers"]}
                onSelect={(item) => setSearchMode(item)}
              />
              <input
                type="text"
                placeholder={`Search ${searchMode === "Find Suppliers" ? "products and suppliers" : "buyers and requests"}`}
                className="flex-1 h-full pl-4 pr-4 outline-none text-gray-900 placeholder:text-gray-400 text-[15px]"
              />
              <button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-8 font-bold flex items-center gap-2 transition-colors shrink-0 outline-none rounded-r-[4px] h-full">
                <Search className="w-4 h-4 stroke-[3]" />
                Search
              </button>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-4 md:gap-6 shrink-0">
            {/* Mobile Search Toggle */}
            <button 
              className="md:hidden p-1 text-gray-900 hover:text-[var(--color-primary)] transition-colors outline-none"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            >
              <Search className="w-6 h-6" />
            </button>

            {/* Desktop Actions */}
            <Tooltip>
              <Link href="#" className="hidden lg:flex items-center gap-2.5 hover:[&>svg]:text-[var(--color-primary)]">
                <ClipboardEdit className="w-6 h-6 text-gray-600 transition-colors" />
                <div className="flex flex-col leading-none">
                  <span className="text-[11px] text-gray-500 font-medium hover:text-gray-600 transition-colors">Post Buying</span>
                  <span className="text-sm font-bold text-gray-800 hover:text-[var(--color-primary)] transition-colors mt-0.5">Request</span>
                </div>
              </Link>
            </Tooltip>

            <Tooltip>
              <Link href="#" className="hidden sm:flex items-center gap-2.5 hover:[&>svg]:text-[var(--color-primary)]">
                <User className="w-6 h-6 text-gray-600 transition-colors" />
                <div className="flex flex-col leading-none">
                  <span className="text-[11px] text-gray-500 font-medium hover:text-gray-600 transition-colors">Buyer</span>
                  <span className="text-sm font-bold text-gray-800 hover:text-[var(--color-primary)] transition-colors mt-0.5">Login</span>
                </div>
              </Link>
            </Tooltip>

            <Tooltip>
              <Link href="#" className="hidden sm:flex items-center gap-2.5 hover:[&>svg]:text-[var(--color-primary)]">
                <Store className="w-6 h-6 text-gray-600 transition-colors" />
                <div className="flex flex-col leading-none">
                  <span className="text-[11px] text-gray-500 font-medium hover:text-gray-600 transition-colors">Supplier</span>
                  <span className="text-sm font-bold text-gray-800 hover:text-[var(--color-primary)] transition-colors mt-0.5">Login</span>
                </div>
              </Link>
            </Tooltip>

            <div className="w-px h-8 bg-gray-200 hidden sm:block"></div>

            <Tooltip>
              <button className="hidden sm:flex items-center gap-1.5 outline-none hover:[&>svg]:text-gray-800">
                <img
                  src="https://flagcdn.com/w20/us.png"
                  alt="English"
                  className="w-5 h-auto rounded-sm shadow-[0_0_2px_rgba(0,0,0,0.2)]"
                />
                <ChevronDown className="w-4 h-4 text-gray-500 transition-colors" />
              </button>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar Expandable Area */}
      {mobileSearchOpen && (
        <div className="md:hidden border-b border-gray-100 bg-gray-50 px-4 py-3 animate-in slide-in-from-top-2">
          <div className="flex w-full rounded-md border border-[var(--color-primary)] bg-white overflow-hidden shadow-sm h-[44px]">
            <select 
              className="bg-gray-50 border-r border-gray-200 px-2 py-2 text-sm text-gray-700 outline-none max-w-[100px]"
              value={searchMode}
              onChange={(e) => setSearchMode(e.target.value)}
            >
              <option value="Find Suppliers">Suppliers</option>
              <option value="Find Buyers">Buyers</option>
            </select>
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 h-full pl-3 pr-2 outline-none text-gray-900 text-sm placeholder:text-gray-400"
            />
            <button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-4 flex items-center justify-center transition-colors h-full">
              <Search className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      )}

      {/* Bottom Tier: Sub-navigation (Desktop) */}
      <div className="border-b border-gray-200 bg-white hidden md:block shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">

          <div className="flex items-center h-full">
            <Tooltip>
              <button className="flex items-center gap-2 px-2 mr-6 text-gray-800 hover:text-[var(--color-primary)] font-bold transition-colors h-full border-b-2 border-transparent hover:border-[var(--color-primary)]">
                <List className="w-5 h-5" />
                All categories
              </button>
            </Tooltip>

            <nav className="flex items-center gap-8 h-full">
              <Dropdown
                trigger={searchMode}
                items={["Find Suppliers", "Find Buyers"]}
                onSelect={(item) => setSearchMode(item)}
              />
              <Tooltip>
                <Link href="#" className="text-[15px] font-medium text-gray-700 hover:text-[var(--color-primary)] transition-colors flex items-center gap-2 h-full border-b-2 border-transparent hover:border-[var(--color-primary)]">
                  Online Now
                  <span className="bg-red-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full leading-none">
                    8591
                  </span>
                </Link>
              </Tooltip>
            </nav>
          </div>

          <div className="flex items-center gap-6 h-full">
            <Tooltip>
              <Link href="#" className="text-[15px] font-bold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] flex items-center gap-1.5 h-full transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.518l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>
                Upgrade Membership
              </Link>
            </Tooltip>

            <Tooltip>
              <button className="text-[15px] font-medium text-gray-700 hover:text-[var(--color-primary)] flex items-center gap-1 h-full transition-colors">
                Help Center
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
            </Tooltip>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[9999] flex md:hidden">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="relative w-[85%] max-w-[320px] bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-left">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <Link href="/" className="flex-shrink-0 flex items-center gap-1" onClick={() => setMobileMenuOpen(false)}>
                <span className="text-2xl font-black tracking-tighter text-gray-900">
                  CLEAN<span className="text-[var(--color-primary)]">SUPPLY</span>
                </span>
              </Link>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 -mr-2 text-gray-500 hover:text-gray-900 transition-colors bg-white rounded-full shadow-sm border border-gray-200">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 flex flex-col gap-2">
                <Link href="#" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 text-gray-700 font-semibold transition-colors">
                  <User className="w-5 h-5 text-gray-500" /> Buyer Login
                </Link>
                <Link href="#" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 text-gray-700 font-semibold transition-colors">
                  <Store className="w-5 h-5 text-gray-500" /> Supplier Login
                </Link>
                <Link href="#" className="flex items-center gap-3 p-3 rounded-xl text-[var(--color-primary)] font-semibold transition-colors bg-[var(--color-primary)]/5">
                  <ClipboardEdit className="w-5 h-5" /> Post Buying Request
                </Link>
              </div>
              
              <div className="h-2 w-full bg-gray-50 border-y border-gray-100"></div>
              
              <div className="p-4 flex flex-col gap-3">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-2">Browse Categories</div>
                {["Agriculture & Food", "Apparel & Accessories", "Metals & Minerals", "Chemicals", "Machinery", "Electronics"].map(cat => (
                  <Link key={cat} href="#" className="px-2 py-2.5 text-gray-700 font-medium hover:text-[var(--color-primary)] transition-colors flex items-center justify-between group">
                    {cat}
                    <ChevronDown className="w-4 h-4 text-gray-300 group-hover:text-[var(--color-primary)] -rotate-90 transition-transform" />
                  </Link>
                ))}
              </div>

              <div className="h-2 w-full bg-gray-50 border-y border-gray-100"></div>

              <div className="p-4 flex flex-col gap-3">
                <Link href="#" className="px-2 py-2.5 text-gray-600 font-medium flex items-center gap-2 hover:text-[var(--color-primary)] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-primary)]"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.518l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>
                  Upgrade Membership
                </Link>
                <Link href="#" className="px-2 py-2.5 text-gray-600 font-medium hover:text-[var(--color-primary)] transition-colors">Help Center</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
