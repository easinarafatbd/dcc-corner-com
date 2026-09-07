"use client";

import Link from "next/link";
import { 
  Search, 
  ShoppingCart, 
  Heart, 
  Globe, 
  ChevronDown, 
  Menu, 
  X, 
  Loader2, 
  Flame, 
  MapPin, 
  Truck, 
  HelpCircle, 
  ShieldCheck, 
  Check, 
  Package, 
  Sparkles,
  Tag,
  Star,
  Gift,
  Clock
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { MobileMenu } from "./MobileMenu";
import { AnnouncementBar } from "./AnnouncementBar";
import { WishlistHoverPreview } from "./WishlistHoverPreview";
import { SearchAutocomplete } from "./SearchAutocomplete";

const deliveryLocations = [
  { label: "Bashundhara R/A (Block A - N)", flag: "🇧🇩", code: "BD", sub: "⚡ 24 Hours in Bashundhara" },
  { label: "Gulshan & Banani, Dhaka", flag: "🇧🇩", code: "BD", sub: "Same-Day Delivery" },
  { label: "Uttara & Dhanmondi, Dhaka", flag: "🇧🇩", code: "BD", sub: "Same-Day Delivery" },
  { label: "All Dhaka City", flag: "🇧🇩", code: "BD", sub: "Standard Delivery (৳100)" },
  { label: "Outside Dhaka (Courier)", flag: "🇧🇩", code: "BD", sub: "2-3 Days Courier" },
];

export function Header() {
  const { cart, wishlist, setCartOpen, user, openAuthModal } = useStore();
  const [mounted, setMounted] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  
  // Dropdown states
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [activeNavMenu, setActiveNavMenu] = useState<string | null>(null);
  const navTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const categoryTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleCategoryEnter = () => {
    if (categoryTimeoutRef.current) clearTimeout(categoryTimeoutRef.current);
    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    setActiveNavMenu(null);
    setIsCategoryOpen(true);
  };

  const handleCategoryLeave = () => {
    categoryTimeoutRef.current = setTimeout(() => {
      setIsCategoryOpen(false);
    }, 200);
  };

  const handleNavEnter = (menu: string) => {
    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
    if (categoryTimeoutRef.current) clearTimeout(categoryTimeoutRef.current);
    setIsCategoryOpen(false);
    setActiveNavMenu(menu);
  };

  const handleNavLeave = () => {
    navTimeoutRef.current = setTimeout(() => {
      setActiveNavMenu(null);
    }, 180);
  };
  
  // Preferences
  const [selectedLocation, setSelectedLocation] = useState(deliveryLocations[0]);
  const [selectedLang, setSelectedLang] = useState<"EN" | "BN">("EN");
  const [selectedCurrency, setSelectedCurrency] = useState<"BDT" | "USD">("BDT");

  const categoryRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Fetch dynamic categories from database
    setIsLoadingCategories(true);
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(err => console.error("Failed to load categories:", err))
      .finally(() => {
        setIsLoadingCategories(false);
      });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Global click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (categoryRef.current && !categoryRef.current.contains(target)) {
        setIsCategoryOpen(false);
      }
      if (locationRef.current && !locationRef.current.contains(target)) {
        setIsLocationOpen(false);
      }
      if (langRef.current && !langRef.current.contains(target)) {
        setIsLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const cartItemsCount = mounted ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;
  const wishlistCount = mounted ? wishlist.length : 0;

  return (
    <>
      {/* 1. Top Slim Flash Sale Ticker */}
      <AnnouncementBar />

      {/* 2. Master Header with Rounded Top Corners */}
      <header className={`sticky top-0 z-40 w-full transition-colors duration-200 ${isScrolled ? "bg-white" : "bg-[#0E2620]"}`}>
        <div 
          className={`w-full bg-white transition-all duration-200 ${
            isScrolled 
              ? "rounded-none shadow-md border-b border-[#E5E7EB]" 
              : "rounded-t-[24px] sm:rounded-t-[32px] border-b border-[#E5E7EB]/70"
          }`}
        >
          {/* ===================== TOP ROW: Logo, Search Bar Pill, Utility Icons, CTA ===================== */}
          <div className="container mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex h-14 sm:h-16 lg:h-17 items-center justify-between gap-2 sm:gap-4 lg:gap-6 pt-1 sm:pt-1.5">
            
            {/* Left: Mobile Menu Toggle & Brand Logo */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="lg:hidden">
                <MobileMenu />
              </div>

              <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group">
                {/* Deep Forest Monogram Box with Warm Accent */}
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#163A32] flex items-center justify-center text-white shadow-sm shadow-[#163A32]/20 group-hover:scale-105 transition-transform duration-200 border border-[#6B8F71]/30">
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.3" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 text-[#D6A84F]"
                  >
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>

                {/* Typography Brand Name */}
                <div className="flex flex-col">
                  <span className="text-lg sm:text-2xl font-black text-[#111827] tracking-tight leading-none flex items-baseline">
                    DCC<span className="font-bold text-[#6B8F71] ml-0.5 sm:ml-1">Corner</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-[#4B5563] font-semibold tracking-wider uppercase mt-0.5 hidden sm:block">
                    Imported Products Wholesale Rate
                  </span>
                </div>
              </Link>
            </div>

            {/* Middle: Smart Autocomplete Search Box (Desktop) */}
            <div className="flex-1 max-w-3xl mx-2 sm:mx-4 hidden sm:block">
              <SearchAutocomplete variant="desktop" />
            </div>

            {/* Right: Wishlist, Cart, User, and "Create account" Button */}
            <div className="flex items-center space-x-1 sm:space-x-2.5 shrink-0">
              
              {/* 1. Wishlist Icon ❤️ with Desktop Hover Preview & Responsive Navigation */}
              <WishlistHoverPreview />

              {/* 4. Cart Icon 🛒 (Alibaba Style) */}
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="Shopping Cart"
                className="p-2 text-[#111827] hover:text-[#163A32] hover:bg-[#F7F8F5] rounded-full transition-colors cursor-pointer relative"
              >
                <ShoppingCart className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[1.8]" />
                {cartItemsCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#163A32] text-white text-[10px] font-black rounded-full flex items-center justify-center shadow-xs">
                    {cartItemsCount}
                  </span>
                )}
              </button>

              {/* Primary Pill CTA Button ("Create account" / "My Account") */}
              <div className="hidden sm:block">
                {user ? (
                  <Link
                    href={user.role === "ADMIN" ? "/dcc-hq" : "/dashboard"}
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#163A32] hover:bg-[#0E2620] text-white text-xs font-bold shadow-xs shadow-[#163A32]/20 transition-all hover:scale-102 cursor-pointer"
                  >
                    <span>{user.role === "ADMIN" ? "Admin HQ" : "My Account"}</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => openAuthModal("signup")}
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#163A32] hover:bg-[#0E2620] text-white text-xs font-bold shadow-xs shadow-[#163A32]/20 transition-all hover:scale-102 cursor-pointer"
                  >
                    <span>Create account</span>
                  </button>
                )}
              </div>

            </div>

          </div>
        </div>

        {/* Mobile Smart Autocomplete Search Bar */}
        <div className="sm:hidden px-3 pb-2.5">
          <SearchAutocomplete variant="mobile" />
        </div>

        {/* ===================== BOTTOM ROW: 2-Tier Sub-Navigation with Rich Hover Mega-Menus ===================== */}
        <div 
          className="hidden lg:block pb-2 pt-0.5 relative"
          onMouseLeave={handleNavLeave}
        >
          <div className="container mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex h-9 items-center justify-between text-xs font-bold text-[#111827]">
              
              {/* Left Subnav: "≡ All categories" + Trade Links with Hover Mega Dropdowns */}
              <div className="flex items-center space-x-6">
                
                {/* ≡ All categories Dropdown Trigger Button */}
                <div 
                  className="relative py-1" 
                  ref={categoryRef}
                  onMouseEnter={handleCategoryEnter}
                  onMouseLeave={handleCategoryLeave}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (isCategoryOpen) {
                        setIsCategoryOpen(false);
                      } else {
                        handleCategoryEnter();
                      }
                    }}
                    className={`flex items-center gap-2 py-1.5 px-3 rounded-lg transition-colors cursor-pointer group ${
                      isCategoryOpen ? "bg-[#163A32] text-white" : "hover:bg-[#F7F8F5] text-[#111827]"
                    }`}
                  >
                    <Menu className={`w-4 h-4 transition-transform ${isCategoryOpen ? "text-[#D6A84F]" : "text-[#163A32] group-hover:scale-110"}`} />
                    <span>All categories</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isCategoryOpen ? "rotate-180 text-white" : "text-[#4B5563]"}`} />
                  </button>

                  {/* Mega Dropdown Panel for All Categories with Seamless Hover Bridge (pt-1.5) */}
                  {isCategoryOpen && (
                    <div 
                      className="absolute top-full left-0 pt-1.5 z-50 animate-in fade-in zoom-in-98 duration-150"
                      onMouseEnter={handleCategoryEnter}
                      onMouseLeave={handleCategoryLeave}
                    >
                      <div className="w-80 bg-white border border-[#E5E7EB] rounded-2xl shadow-2xl p-3 divide-y divide-slate-100 max-h-[480px] overflow-y-auto">
                        <div className="px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-[#163A32] bg-[#F7F8F5] rounded-xl mb-1 flex items-center justify-between">
                          <span>Browse Categories</span>
                          <span className="text-[10px] text-[#6B8F71] font-bold">100% Imported</span>
                        </div>
                        
                        {isLoadingCategories ? (
                          <div className="py-2 space-y-2 px-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <div key={i} className="flex items-center gap-3 px-3 py-2 animate-pulse rounded-xl bg-slate-50/80">
                                <div className="w-8 h-8 rounded-lg bg-slate-200 shrink-0" />
                                <div className="flex-1 space-y-1.5 min-w-0">
                                  <div className="h-3.5 bg-slate-200 rounded-md w-3/4" />
                                  <div className="h-2.5 bg-slate-100 rounded-md w-1/2" />
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : categories.length > 0 ? (
                          <div className="py-1 space-y-0.5">
                            {categories.map((cat) => (
                              <Link
                                key={cat._id || cat.slug}
                                href={`/category/${cat.slug}`}
                                onClick={() => {
                                  setIsCategoryOpen(false);
                                  if (categoryTimeoutRef.current) clearTimeout(categoryTimeoutRef.current);
                                }}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors group cursor-pointer"
                              >
                                {cat.image ? (
                                  <div className="w-8 h-8 rounded-lg bg-[#F7F8F5] overflow-hidden shrink-0 border border-slate-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                                  </div>
                                ) : (
                                  <div className="w-8 h-8 rounded-lg bg-[#163A32]/10 text-[#163A32] font-black text-sm flex items-center justify-center shrink-0 border border-[#163A32]/15 group-hover:bg-[#163A32] group-hover:text-white transition-colors font-heading">
                                    {cat.name?.charAt(0) || '•'}
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <p className="font-bold text-xs text-[#111827] group-hover:text-[#163A32] truncate">{cat.name}</p>
                                  <p className="text-[10px] text-[#4B5563] font-normal truncate">
                                    {cat.productCount !== undefined ? `${cat.productCount} ${cat.productCount === 1 ? 'Product' : 'Products'}` : 'Direct Imported'}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        ) : (
                          <div className="py-6 text-center px-4">
                            <p className="text-xs font-semibold text-[#6B7280]">No categories found</p>
                          </div>
                        )}

                        <div className="pt-2">
                          <Link
                            href="/shop"
                            onClick={() => {
                              setIsCategoryOpen(false);
                              if (categoryTimeoutRef.current) clearTimeout(categoryTimeoutRef.current);
                            }}
                            className="flex items-center justify-center w-full py-2 bg-[#F7F8F5] hover:bg-[#163A32]/10 text-[#163A32] rounded-xl font-extrabold text-xs transition-colors cursor-pointer"
                          >
                            View All Imported Products →
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Navlink 1: Wholesale Deals (Triggers Mega-Dropdown on Hover) */}
                <div 
                  className="relative py-1"
                  onMouseEnter={() => handleNavEnter("wholesale")}
                >
                  <Link
                    href="/shop?offers=true"
                    className={`transition-colors flex items-center gap-1.5 py-1 whitespace-nowrap cursor-pointer ${
                      activeNavMenu === "wholesale" ? "text-[#163A32] font-black border-b-2 border-[#163A32]" : "text-[#111827] hover:text-[#163A32]"
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5 text-[#D6A84F] fill-[#D6A84F]" />
                    <span>Wholesale Deals</span>
                  </Link>
                </div>

                {/* Navlink 2: Direct Imports / Verified (Triggers Mega-Dropdown on Hover) */}
                <div 
                  className="relative py-1"
                  onMouseEnter={() => handleNavEnter("verified")}
                >
                  <Link
                    href="/shop?sort=popular"
                    className={`transition-colors flex items-center gap-1 py-1 whitespace-nowrap cursor-pointer ${
                      activeNavMenu === "verified" ? "text-[#163A32] font-black border-b-2 border-[#163A32]" : "text-[#4B5563] hover:text-[#163A32]"
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#6B8F71]" />
                    <span>Verified Direct Imports</span>
                  </Link>
                </div>

                {/* Navlink 3: New Arrivals (Triggers Mega-Dropdown on Hover) */}
                <div 
                  className="relative py-1"
                  onMouseEnter={() => handleNavEnter("new-arrivals")}
                >
                  <Link
                    href="/shop?sort=newest"
                    className={`transition-colors flex items-center gap-1 py-1 whitespace-nowrap cursor-pointer ${
                      activeNavMenu === "new-arrivals" ? "text-[#163A32] font-black border-b-2 border-[#163A32]" : "text-[#4B5563] hover:text-[#163A32]"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#D6A84F]" />
                    <span>New Arrivals</span>
                  </Link>
                </div>

              </div>

              {/* Right Subnav: 4 Information & Support Links with Hover Dropdowns */}
              <div className="flex items-center space-x-6 text-[#4B5563] font-semibold">
                
                {/* Info 1: About DCC Corner */}
                <Link
                  href="/#about-us"
                  onMouseEnter={() => handleNavEnter("about")}
                  className="hover:text-[#163A32] transition-colors whitespace-nowrap py-1"
                >
                  About DCC Corner
                </Link>

                {/* Info 2: Help Center (Triggers Dropdown on Hover) */}
                <div 
                  className="relative py-1"
                  onMouseEnter={() => handleNavEnter("help")}
                >
                  <Link
                    href="/#trust-badges"
                    className={`transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                      activeNavMenu === "help" ? "text-[#163A32] font-bold" : "hover:text-[#163A32]"
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-[#6B8F71]" />
                    <span>Help Center</span>
                  </Link>
                </div>

                {/* Info 3: Bashundhara Express (Triggers Dropdown on Hover) */}
                <div 
                  className="relative py-1"
                  onMouseEnter={() => handleNavEnter("express")}
                >
                  <Link
                    href="/checkout"
                    className={`transition-colors flex items-center gap-1 whitespace-nowrap font-bold ${
                      activeNavMenu === "express" ? "text-[#163A32] underline" : "text-[#163A32] hover:opacity-80"
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 text-[#163A32]" />
                    <span>Bashundhara Express</span>
                  </Link>
                </div>

                {/* Info 4: Track Order */}
                <Link
                  href="/track-order"
                  onMouseEnter={() => handleNavEnter("track")}
                  className="hover:text-[#163A32] transition-colors flex items-center gap-1 whitespace-nowrap py-1"
                >
                  <Package className="w-3.5 h-3.5 text-[#6B8F71]" />
                  <span>Track Order</span>
                </Link>

              </div>

            </div>
          </div>

          {/* ===================== FULL WIDTH MEGA MENU DROPDOWNS ON HOVER ===================== */}

          {/* 1. WHOLESALE DEALS MEGA MENU (Exact Layout Matching User Screenshot) */}
          {activeNavMenu === "wholesale" && (
            <div 
              className="absolute top-full left-0 right-0 z-50 pt-2 animate-in fade-in zoom-in-98 duration-150"
              onMouseEnter={() => {
                if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
              }}
              onMouseLeave={handleNavLeave}
            >
              <div className="container mx-auto px-3 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-2xl p-6 lg:p-8 grid grid-cols-12 gap-6 text-[#111827]">
                  
                  {/* Column 1: BROWSE DEALS */}
                  <div className="col-span-2 space-y-3">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Browse Deals
                    </p>
                    <ul className="space-y-2.5 text-xs font-semibold text-[#4B5563]">
                      <li>
                        <Link 
                          href="/shop?offers=true" 
                          onClick={() => setActiveNavMenu(null)}
                          className="flex items-center gap-2 hover:text-[#163A32] hover:translate-x-1 transition-all group"
                        >
                          <Tag className="w-3.5 h-3.5 text-[#6B8F71] group-hover:text-[#163A32]" />
                          <span>All Wholesale Deals</span>
                        </Link>
                      </li>
                      <li>
                        <Link 
                          href="/shop?sort=popular&offers=true" 
                          onClick={() => setActiveNavMenu(null)}
                          className="flex items-center gap-2 hover:text-[#163A32] hover:translate-x-1 transition-all group"
                        >
                          <Star className="w-3.5 h-3.5 text-[#D6A84F] group-hover:text-[#163A32]" />
                          <span>Top Selling Deals</span>
                        </Link>
                      </li>
                      <li>
                        <Link 
                          href="/shop?q=bulk" 
                          onClick={() => setActiveNavMenu(null)}
                          className="flex items-center gap-2 hover:text-[#163A32] hover:translate-x-1 transition-all group"
                        >
                          <Package className="w-3.5 h-3.5 text-[#6B8F71] group-hover:text-[#163A32]" />
                          <span>Bulk Save Offers</span>
                        </Link>
                      </li>
                      <li>
                        <Link 
                          href="/shop?offers=true" 
                          onClick={() => setActiveNavMenu(null)}
                          className="flex items-center gap-2 hover:text-[#163A32] hover:translate-x-1 transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#D6A84F] group-hover:text-[#163A32]" />
                          <span>Seasonal Offers</span>
                        </Link>
                      </li>
                      <li>
                        <Link 
                          href="/shop?sort=discount" 
                          onClick={() => setActiveNavMenu(null)}
                          className="flex items-center gap-2 hover:text-red-600 hover:translate-x-1 transition-all group text-red-600/90"
                        >
                          <Flame className="w-3.5 h-3.5 fill-red-600 text-red-600" />
                          <span>Clearance Sale</span>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 2: SHOP BY CATEGORY */}
                  <div className="col-span-3 space-y-3">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Shop By Category
                    </p>
                    {isLoadingCategories ? (
                      <div className="space-y-2 py-1">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div key={i} className="flex items-center gap-2 animate-pulse">
                            <div className="w-4 h-4 rounded-xs bg-slate-200" />
                            <div className="h-3 bg-slate-200 rounded-md w-28" />
                          </div>
                        ))}
                      </div>
                    ) : categories.length > 0 ? (
                      <ul className="space-y-2 text-xs font-semibold text-[#4B5563]">
                        {categories.slice(0, 8).map((cat) => (
                          <li key={cat._id || cat.slug}>
                            <Link 
                              href={`/category/${cat.slug}`} 
                              onClick={() => setActiveNavMenu(null)} 
                              className="flex items-center gap-2 hover:text-[#163A32] hover:translate-x-1 transition-all group"
                            >
                              {cat.image ? (
                                <img src={cat.image} alt={cat.name} className="w-4 h-4 rounded-xs object-cover" />
                              ) : (
                                <span className="w-4 h-4 rounded-xs bg-[#163A32]/10 text-[#163A32] text-[10px] font-bold flex items-center justify-center">
                                  {cat.name?.charAt(0) || '🏷️'}
                                </span>
                              )}
                              <span className="truncate">{cat.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-slate-400">No categories found</p>
                    )}
                    <Link 
                      href="/shop" 
                      onClick={() => setActiveNavMenu(null)} 
                      className="inline-flex items-center gap-1 text-xs font-black text-[#163A32] hover:text-[#6B8F71] transition-colors pt-1"
                    >
                      View All Categories {categories.length > 0 ? `(${categories.length})` : ''} →
                    </Link>
                  </div>

                  {/* Column 3: SHOP BY BRAND */}
                  <div className="col-span-2 space-y-3">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Shop By Brand
                    </p>
                    <ul className="space-y-2 text-xs font-semibold text-[#4B5563]">
                      <li>
                        <Link href="/shop?q=Ferrero" onClick={() => setActiveNavMenu(null)} className="hover:text-[#163A32] hover:translate-x-1 transition-all block">
                          Ferrero Rocher
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Nestle" onClick={() => setActiveNavMenu(null)} className="hover:text-[#163A32] hover:translate-x-1 transition-all block">
                          Nestle
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Lays" onClick={() => setActiveNavMenu(null)} className="hover:text-[#163A32] hover:translate-x-1 transition-all block">
                          Lays
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Pringles" onClick={() => setActiveNavMenu(null)} className="hover:text-[#163A32] hover:translate-x-1 transition-all block">
                          Pringles
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Heinz" onClick={() => setActiveNavMenu(null)} className="hover:text-[#163A32] hover:translate-x-1 transition-all block">
                          Heinz
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Barilla" onClick={() => setActiveNavMenu(null)} className="hover:text-[#163A32] hover:translate-x-1 transition-all block">
                          Barilla
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Red+Bull" onClick={() => setActiveNavMenu(null)} className="hover:text-[#163A32] hover:translate-x-1 transition-all block">
                          Red Bull
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Nescafe" onClick={() => setActiveNavMenu(null)} className="hover:text-[#163A32] hover:translate-x-1 transition-all block">
                          Nescafe
                        </Link>
                      </li>
                    </ul>
                    <Link 
                      href="/shop" 
                      onClick={() => setActiveNavMenu(null)}
                      className="inline-flex items-center gap-1 text-xs font-black text-[#163A32] hover:text-[#6B8F71] transition-colors pt-1"
                    >
                      View All Brands →
                    </Link>
                  </div>

                  {/* Column 4: EXTRA */}
                  <div className="col-span-2 space-y-3">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Extra
                    </p>
                    <ul className="space-y-2.5 text-xs font-semibold text-[#4B5563]">
                      <li>
                        <Link href="/shop?offers=true" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 hover:text-[#163A32] hover:translate-x-1 transition-all">
                          <Clock className="w-3.5 h-3.5 text-[#6B8F71]" />
                          <span>Combo Deals</span>
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=hampers" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 hover:text-[#163A32] hover:translate-x-1 transition-all">
                          <Gift className="w-3.5 h-3.5 text-[#D6A84F]" />
                          <span>Gift Packs & Hampers</span>
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?sort=newest" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 hover:text-[#163A32] hover:translate-x-1 transition-all">
                          <Sparkles className="w-3.5 h-3.5 text-[#6B8F71]" />
                          <span>Upcoming Deals</span>
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?offers=true" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 hover:text-[#163A32] hover:translate-x-1 transition-all">
                          <Star className="w-3.5 h-3.5 text-[#D6A84F]" />
                          <span>Deal of the Day</span>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 5: BULK ORDER PROMO BENTO CARD (Right Side) */}
                  <div className="col-span-3 bg-[#163A32] text-white rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden shadow-lg group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#D6A84F]/15 rounded-full blur-2xl pointer-events-none" />
                    
                    <div>
                      <h4 className="text-base font-black text-white leading-tight font-heading">
                        Bulk Order?
                      </h4>
                      <p className="text-xs text-slate-300 font-medium mt-1 leading-relaxed">
                        Get extra wholesale discounts on bulk orders for your business, events & corporate gifting.
                      </p>
                    </div>

                    <div className="my-3 flex justify-center">
                      <div className="w-24 h-20 bg-white/10 rounded-xl p-2 flex items-center justify-center border border-white/20 group-hover:scale-105 transition-transform">
                        <Package className="w-12 h-12 text-[#D6A84F]" />
                      </div>
                    </div>

                    <Link
                      href="/checkout"
                      onClick={() => setActiveNavMenu(null)}
                      className="w-full py-2.5 bg-[#D6A84F] hover:bg-[#E0BC70] text-[#163A32] rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm hover:scale-102 cursor-pointer"
                    >
                      <span>Contact Us →</span>
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* 2. VERIFIED DIRECT IMPORTS MEGA MENU */}
          {activeNavMenu === "verified" && (
            <div 
              className="absolute top-full left-0 right-0 z-50 pt-2 animate-in fade-in zoom-in-98 duration-150"
              onMouseEnter={() => {
                if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
              }}
              onMouseLeave={handleNavLeave}
            >
              <div className="container mx-auto px-3 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-2xl p-6 lg:p-8 grid grid-cols-12 gap-6 text-[#111827]">
                  
                  {/* Origin Countries */}
                  <div className="col-span-4 space-y-3 border-r border-[#E5E7EB] pr-6">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Direct Import Origins
                    </p>
                    <ul className="grid grid-cols-2 gap-2.5 text-xs font-bold text-[#4B5563]">
                      <li>
                        <Link href="/shop?q=UK" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span className="text-base">🇬🇧</span> United Kingdom
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Swiss" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span className="text-base">🇨🇭</span> Switzerland
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Belgium" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span className="text-base">🇧🇪</span> Belgium
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Germany" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span className="text-base">🇩🇪</span> Germany
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=USA" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span className="text-base">🇺🇸</span> United States
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=Japan" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span className="text-base">🇯🇵</span> Japan & Korea
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Verification Guarantee */}
                  <div className="col-span-4 space-y-3 border-r border-[#E5E7EB] pr-6">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Quality & Authenticity Checks
                    </p>
                    <div className="space-y-3 text-xs">
                      <div className="p-3 rounded-2xl bg-[#F7F8F5] border border-[#E5E7EB]">
                        <p className="font-bold text-[#163A32] flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#163A32]" />
                          100% Original Batch Seal
                        </p>
                        <p className="text-[11px] text-[#4B5563] mt-0.5 font-normal">
                          All products are scanned and verified against manufacturer barcode databases.
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#F7F8F5] border border-[#E5E7EB]">
                        <p className="font-bold text-[#6B8F71] flex items-center gap-1.5">
                          <Truck className="w-4 h-4 text-[#6B8F71]" />
                          Cold-Chain Climate Storage
                        </p>
                        <p className="text-[11px] text-[#4B5563] mt-0.5 font-normal">
                          Chocolates and confections are kept in 18°C temperature control to prevent melting.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Importer Advantage Card */}
                  <div className="col-span-4 bg-gradient-to-br from-[#163A32] to-[#0E2620] text-white rounded-2xl p-5 flex flex-col justify-between shadow-lg">
                    <div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D6A84F]/20 text-[#D6A84F] text-[10px] font-black mb-2">
                        Direct Importer Advantage
                      </span>
                      <h4 className="text-base font-black text-white leading-tight font-heading">
                        Zero Middlemen, Genuine Wholesale Savings
                      </h4>
                      <p className="text-xs text-slate-300 font-medium mt-1 leading-relaxed">
                        We import container shipments directly from European factories, passing on maximum savings to you.
                      </p>
                    </div>

                    <Link
                      href="/shop?sort=popular"
                      onClick={() => setActiveNavMenu(null)}
                      className="mt-4 w-full py-2.5 bg-[#D6A84F] hover:bg-[#E0BC70] text-[#163A32] rounded-xl font-black text-xs transition-all text-center"
                    >
                      Browse Verified Imports →
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* 3. NEW ARRIVALS MEGA MENU */}
          {activeNavMenu === "new-arrivals" && (
            <div 
              className="absolute top-full left-0 right-0 z-50 pt-2 animate-in fade-in zoom-in-98 duration-150"
              onMouseEnter={() => {
                if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
              }}
              onMouseLeave={handleNavLeave}
            >
              <div className="container mx-auto px-3 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-2xl p-6 lg:p-8 grid grid-cols-12 gap-6 text-[#111827]">
                  
                  <div className="col-span-4 space-y-3 border-r border-[#E5E7EB] pr-6">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Landed This Week
                    </p>
                    <ul className="space-y-2.5 text-xs font-bold text-[#4B5563]">
                      <li>
                        <Link href="/shop?sort=newest&category=imported-chocolates" onClick={() => setActiveNavMenu(null)} className="flex items-center justify-between p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span>🍫 Fresh Swiss & Belgian Bars</span>
                          <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">New</span>
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?sort=newest&category=instant-noodles" onClick={() => setActiveNavMenu(null)} className="flex items-center justify-between p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span>🍜 Viral Buldak & Ramen Flavors</span>
                          <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">New</span>
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?sort=newest&category=beverages" onClick={() => setActiveNavMenu(null)} className="flex items-center justify-between p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span>☕ Davidoff & European Roasts</span>
                          <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">New</span>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 space-y-3 border-r border-[#E5E7EB] pr-6">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Trending & Limited Editions
                    </p>
                    <ul className="space-y-2.5 text-xs font-bold text-[#4B5563]">
                      <li>
                        <Link href="/shop?q=Dubai" onClick={() => setActiveNavMenu(null)} className="flex items-center justify-between p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span>✨ Dubai Pistachio Knafeh Chocolates</span>
                          <span className="text-[10px] text-[#D6A84F] bg-[#D6A84F]/10 px-2 py-0.5 rounded-full font-bold">Hot</span>
                        </Link>
                      </li>
                      <li>
                        <Link href="/shop?q=hampers" onClick={() => setActiveNavMenu(null)} className="flex items-center justify-between p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <span>🎁 Luxury Festive Gift Hampers</span>
                          <span className="text-[10px] text-[#D6A84F] bg-[#D6A84F]/10 px-2 py-0.5 rounded-full font-bold">Hot</span>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 bg-[#F7F8F5] rounded-2xl p-5 border border-[#E5E7EB] flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#6B8F71]">Weekly Drop</span>
                      <h4 className="text-sm font-black text-[#111827] mt-1 font-heading">
                        Be The First To Taste Limited Batches
                      </h4>
                      <p className="text-xs text-[#4B5563] mt-1">
                        Stock flies fast. Reserve your favorite imported treats before they sell out.
                      </p>
                    </div>
                    <Link
                      href="/shop?sort=newest"
                      onClick={() => setActiveNavMenu(null)}
                      className="mt-4 w-full py-2 bg-[#163A32] text-white rounded-xl font-bold text-xs text-center hover:bg-[#0E2620] transition-colors"
                    >
                      Explore All New Arrivals →
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* 4. BASHUNDHARA EXPRESS MEGA MENU */}
          {activeNavMenu === "express" && (
            <div 
              className="absolute top-full left-0 right-0 z-50 pt-2 animate-in fade-in zoom-in-98 duration-150"
              onMouseEnter={() => {
                if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
              }}
              onMouseLeave={handleNavLeave}
            >
              <div className="container mx-auto px-3 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-2xl p-6 lg:p-8 grid grid-cols-12 gap-6 text-[#111827]">
                  
                  <div className="col-span-4 space-y-3 border-r border-[#E5E7EB] pr-6">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Bashundhara R/A Zones
                    </p>
                    <ul className="space-y-2 text-xs font-semibold text-[#4B5563]">
                      <li className="flex items-center justify-between p-2 rounded-xl bg-[#F7F8F5]">
                        <span className="font-bold text-[#111827]">Block A, B, C, D, E</span>
                        <span className="text-[11px] text-[#163A32] font-black">⚡ 24 Hours Delivery</span>
                      </li>
                      <li className="flex items-center justify-between p-2 rounded-xl bg-[#F7F8F5]">
                        <span className="font-bold text-[#111827]">Block F, G, H, I, J</span>
                        <span className="text-[11px] text-[#163A32] font-black">⚡ 24 Hours Delivery</span>
                      </li>
                      <li className="flex items-center justify-between p-2 rounded-xl bg-[#F7F8F5]">
                        <span className="font-bold text-[#111827]">Block K, L, M, N & Beyond</span>
                        <span className="text-[11px] text-[#163A32] font-black">⚡ 24 Hours Delivery</span>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 space-y-3 border-r border-[#E5E7EB] pr-6">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Delivery Benefits
                    </p>
                    <div className="space-y-2 text-xs text-[#4B5563]">
                      <p className="font-bold text-[#163A32] flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#163A32]" /> Free Shipping Over ৳1500
                      </p>
                      <p className="font-bold text-[#163A32] flex items-center gap-1.5">
                        <Package className="w-4 h-4 text-[#6B8F71]" /> Insulated Protective Packaging
                      </p>
                      <p className="font-bold text-[#163A32] flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-[#D6A84F]" /> Cash on Delivery & bKash Accepted
                      </p>
                    </div>
                  </div>

                  <div className="col-span-4 bg-[#163A32] text-white rounded-2xl p-5 flex flex-col justify-between shadow-lg">
                    <div>
                      <h4 className="text-base font-black text-white font-heading">
                        Need Treats Delivered ASAP?
                      </h4>
                      <p className="text-xs text-slate-300 font-medium mt-1">
                        Place your order now to get it delivered directly to your Bashundhara flat or office.
                      </p>
                    </div>
                    <Link
                      href="/checkout"
                      onClick={() => setActiveNavMenu(null)}
                      className="mt-4 w-full py-2.5 bg-[#D6A84F] hover:bg-[#E0BC70] text-[#163A32] rounded-xl font-black text-xs text-center transition-all"
                    >
                      Instant Express Checkout →
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* 5. HELP CENTER MEGA MENU */}
          {activeNavMenu === "help" && (
            <div 
              className="absolute top-full left-0 right-0 z-50 pt-2 animate-in fade-in zoom-in-98 duration-150"
              onMouseEnter={() => {
                if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
              }}
              onMouseLeave={handleNavLeave}
            >
              <div className="container mx-auto px-3 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-2xl p-6 lg:p-8 grid grid-cols-12 gap-6 text-[#111827]">
                  
                  <div className="col-span-6 space-y-3 border-r border-[#E5E7EB] pr-6">
                    <p className="text-[11px] font-black tracking-wider text-[#9CA3AF] uppercase">
                      Customer Care & Orders
                    </p>
                    <ul className="space-y-2 text-xs font-semibold text-[#4B5563]">
                      <li>
                        <Link href="/track-order" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <Package className="w-4 h-4 text-[#6B8F71]" />
                          <span>Track Your Active Order</span>
                        </Link>
                      </li>
                      <li>
                        <Link href="/#trust-badges" onClick={() => setActiveNavMenu(null)} className="flex items-center gap-2 p-2 rounded-xl hover:bg-[#F7F8F5] hover:text-[#163A32] transition-colors">
                          <ShieldCheck className="w-4 h-4 text-[#163A32]" />
                          <span>Authenticity Guarantee & Replacements</span>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-6 bg-[#F7F8F5] rounded-2xl p-5 border border-[#E5E7EB] flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-black text-[#111827] font-heading">
                        Need Assistance or Wholesale Bulk Support?
                      </h4>
                      <p className="text-xs text-[#4B5563] mt-1">
                        Our customer service team is ready to assist you via WhatsApp or phone call.
                      </p>
                    </div>
                    <div className="flex items-center gap-3 mt-4">
                      <a
                        href="https://wa.me/8801700000000"
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-2 bg-[#163A32] hover:bg-[#0E2620] text-white rounded-xl font-bold text-xs text-center transition-colors"
                      >
                        Chat on WhatsApp
                      </a>
                      <Link
                        href="/track-order"
                        onClick={() => setActiveNavMenu(null)}
                        className="flex-1 py-2 bg-white border border-[#E5E7EB] hover:border-[#163A32] text-[#111827] rounded-xl font-bold text-xs text-center transition-colors"
                      >
                        Track Order
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

        </div>

        {/* Single Mobile Smooth Horizontal Category Slider (1 Clean Row Only) */}
        <div className="lg:hidden border-t border-[#E5E7EB] bg-[#F7F8F5] py-2 px-3 overflow-x-auto flex items-center gap-2 text-xs font-bold text-[#111827] scrollbar-none [&::-webkit-scrollbar]:hidden">
          <Link
            href="/shop"
            className="px-3 py-1.5 bg-white border border-[#E5E7EB] rounded-full shrink-0 hover:border-[#163A32] flex items-center gap-1 text-[#163A32] shadow-2xs font-extrabold"
          >
            <Menu className="w-3.5 h-3.5" />
            <span>All</span>
          </Link>
          <Link
            href="/shop?offers=true"
            className="px-3 py-1.5 bg-gradient-to-r from-red-50 to-rose-50 border border-red-200 text-red-600 rounded-full shrink-0 flex items-center gap-1.5 shadow-2xs font-black"
          >
            <Flame className="w-3.5 h-3.5 fill-red-600 text-red-600 animate-pulse" />
            <span>Hot Deals</span>
          </Link>
          <Link
            href="/category/sauces"
            className="px-3 py-1.5 bg-white border border-[#E5E7EB] rounded-full shrink-0 hover:border-[#163A32] shadow-2xs flex items-center gap-1.5"
          >
            <span>🥫</span>
            <span>Sauces</span>
          </Link>
          <Link
            href="/category/chocolates"
            className="px-3 py-1.5 bg-white border border-[#E5E7EB] rounded-full shrink-0 hover:border-[#163A32] shadow-2xs flex items-center gap-1.5"
          >
            <span>🍫</span>
            <span>Chocolates</span>
          </Link>
          <Link
            href="/category/coffee"
            className="px-3 py-1.5 bg-white border border-[#E5E7EB] rounded-full shrink-0 hover:border-[#163A32] shadow-2xs flex items-center gap-1.5"
          >
            <span>☕</span>
            <span>Coffee</span>
          </Link>
          <Link
            href="/category/teas"
            className="px-3 py-1.5 bg-white border border-[#E5E7EB] rounded-full shrink-0 hover:border-[#163A32] shadow-2xs flex items-center gap-1.5"
          >
            <span>🍵</span>
            <span>Teas</span>
          </Link>
          <Link
            href="/checkout"
            className="px-3 py-1.5 bg-[#163A32] text-[#D6A84F] border border-[#163A32] rounded-full shrink-0 flex items-center gap-1.5 shadow-2xs font-extrabold"
          >
            <Truck className="w-3.5 h-3.5" />
            <span>24-Hr Delivery</span>
          </Link>
          <Link
            href="/track-order"
            className="px-3 py-1.5 bg-white border border-[#E5E7EB] rounded-full shrink-0 hover:border-[#163A32] text-[#4B5563] shadow-2xs flex items-center gap-1.5"
          >
            <Package className="w-3.5 h-3.5 text-[#6B8F71]" />
            <span>Track</span>
          </Link>
        </div>

        </div>
      </header>
    </>
  );
}
