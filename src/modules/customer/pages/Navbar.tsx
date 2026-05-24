import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShoppingBag, MapPin, ChevronDown, ChevronRight, Search, ShoppingCart, 
  User, X, Shield, Clock, RotateCcw, Truck, Bell
} from 'lucide-react';

interface NavbarProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export function Navbar({ activeCategory, setActiveCategory }: NavbarProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false); 
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Helper utility to safely route users to their exact tab state inside the profile dashboard layout framework
  const handleDropdownNavigation = (tabName: string) => {
    setShowDropdown(false);
    navigate('/profile', { state: { targetTab: tabName } });
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {/* ==================== MOBILE NAVBAR (STICKY) ==================== */}
      <header className="block md:hidden sticky top-0 z-50 bg-[#0b5d5b] shadow-md pb-3 pt-4 px-4 transition-all duration-300">
        {/* Top Row: Location & Actions */}
        <div className="flex justify-between items-center mb-4">
          
          {/* Left: Location Selector */}
          <div className="flex items-center gap-2 text-white cursor-pointer group active:scale-95 transition-transform">
            <MapPin size={24} className="text-teal-200 shrink-0" />
            <div className="flex flex-col">
              <span className="text-[14px] font-black leading-tight tracking-wide">Delivery in 10 mins</span>
              <span className="text-[11px] text-teal-100 font-semibold flex items-center gap-1 opacity-90">
                Home - Noida, UP <ChevronDown size={14} className="group-active:translate-y-0.5 transition-transform" />
              </span>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-5 text-white shrink-0">
            <button className="relative active:scale-90 transition-transform">
              <Bell size={24} className="text-white hover:text-teal-100 transition-colors" />
              {/* Optional small notification dot */}
              <span className="absolute top-0.5 right-1 w-2 h-2 bg-red-500 rounded-full border border-[#0b5d5b]"></span>
            </button>
            <Link to="/cart" className="relative active:scale-90 transition-transform">
              <ShoppingCart size={24} className="text-white hover:text-teal-100 transition-colors" />
              <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#0b5d5b] shadow-sm">
                2
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom Row: Premium Rounded Search Bar */}
        <div className="relative group">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-[#0b5d5b] transition-colors z-10">
            <Search size={18} strokeWidth={2.5} />
          </div>
          <input 
            type="text" 
            placeholder="Search for groceries, fruits, snacks..."
            className="w-full bg-white border border-transparent rounded-2xl py-3 pl-10 pr-4 text-[13px] font-bold text-neutral-800 placeholder:text-neutral-400 focus:ring-4 focus:ring-teal-700/30 outline-none shadow-[0_2px_8px_rgba(0,0,0,0.1)] transition-all duration-300"
          />
        </div>
      </header>

      {/* ==================== DESKTOP NAVBAR ==================== */}
      <header className="hidden md:block sticky top-0 bg-white border-b border-neutral-100 z-40">
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between gap-4 md:gap-6">
          {/* Logo Section */}
          <div className="flex items-center gap-4 md:gap-8">
            <Link to="/" className="flex items-center gap-2 group shrink-0">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white rotate-3 group-hover:rotate-0 transition-transform">
                <ShoppingBag size={24} />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-black text-green-600 leading-none">Quick Store</h1>
                <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Same Day delivery</span>
              </div>
            </Link>
            
            <div className="hidden lg:flex items-center gap-2 bg-neutral-50 px-4 py-2 rounded-xl group cursor-pointer hover:bg-neutral-100 transition-colors">
              <MapPin size={18} className="text-green-500" />
              <div className="text-left">
                <span className="block text-[10px] font-bold text-neutral-400 uppercase leading-none">Deliver to</span>
                <p className="text-xs font-bold text-neutral-800">Noida, UP <ChevronRight size={14} className="inline ml-1" /></p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-green-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search for 'milk, eggs, bread'..."
              className="w-full bg-neutral-100 border-none rounded-2xl py-3.5 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-green-500/20 focus:bg-white transition-all outline-none"
            />
          </div>

          {/* Actions Layout */}
          <div className="flex items-center gap-4 md:gap-6 shrink-0 relative" ref={dropdownRef}>
            
            {/* Profile Logic */}
            <div className="relative">
              <div onClick={() => isLoggedIn ? setShowDropdown(!showDropdown) : setShowAuthModal(true)}>
                {isLoggedIn ? (
                  <HeaderAction 
                    icon={
                      <div className="w-7 h-7 rounded-full bg-neutral-900 flex items-center justify-center text-[11px] font-black text-white ring-2 ring-transparent group-hover:ring-neutral-800/20 transition-all">
                        <User size={14} />
                      </div>
                    } 
                    label="Profile" 
                  />
                ) : (
                  <HeaderAction icon={<User size={20} />} label="Sign In" />
                )}
              </div>

              {/* Profile Dropdown */}
              {showDropdown && isLoggedIn && (
                <div className="absolute right-0 mt-3 w-64 bg-[#23242a] text-neutral-200 rounded-xl shadow-2xl py-1.5 z-50 border border-neutral-800 overflow-hidden font-sans">
                  <button onClick={() => handleDropdownNavigation('Accounts')} className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors text-white text-left">
                    <span>My Account</span>
                    <ChevronRight size={14} className="text-neutral-500" />
                  </button>
                  <button onClick={() => handleDropdownNavigation('Orders')} className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors text-white text-left">
                    <span>My Orders</span>
                    <ChevronRight size={14} className="text-neutral-500" />
                  </button>
                  <button onClick={() => handleDropdownNavigation('Addresses')} className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors text-white text-left">
                    <span>My Delivery Addresses</span>
                    <ChevronRight size={14} className="text-neutral-500" />
                  </button>
                  <button onClick={() => handleDropdownNavigation('Favorites')} className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors text-white text-left">
                    <span>Favorites & Wishlist</span>
                    <ChevronRight size={14} className="text-neutral-500" />
                  </button>
                  <button onClick={() => handleDropdownNavigation('Support')} className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors text-white text-left">
                    <span>Help & Support</span>
                    <ChevronRight size={14} className="text-neutral-500" />
                  </button>
                  <button onClick={() => { setIsLoggedIn(false); setShowDropdown(false); }} className="w-full text-left px-4 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors text-red-400 font-bold border-t border-neutral-800/60 mt-1">
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Cart Component */}
            <Link to="/cart" className="relative group">
              <HeaderAction icon={<ShoppingCart size={20} />} label="Cart" />
              <span className="absolute -top-1 -right-1 bg-green-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                2
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* ==================== LOGIN / SIGNUP MODAL (POPUP) ==================== */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-[32px] overflow-hidden max-w-3xl w-full flex flex-col md:flex-row relative shadow-2xl min-h-[420px]">
            
            {/* Close Cross Button */}
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white md:hover:text-neutral-600 z-50 w-8 h-8 flex items-center justify-center bg-neutral-100 md:bg-transparent rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            {/* Left Side View: Perks Grid */}
            <div className="w-full md:w-[45%] bg-neutral-50 p-8 flex flex-col justify-between border-r border-neutral-100">
              <div>
                <h4 className="text-amber-600 font-extrabold text-sm mb-8 tracking-wide uppercase">Why choose Quick Store?</h4>
                <div className="grid grid-cols-2 gap-y-8 gap-x-4">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-neutral-600 mb-2">
                      <Shield size={18} />
                    </div>
                    <span className="text-[11px] font-bold text-neutral-700">Quality Assured</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-neutral-600 mb-2">
                      <Clock size={18} />
                    </div>
                    <span className="text-[11px] font-bold text-neutral-700">On Time Express</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-neutral-600 mb-2">
                      <RotateCcw size={18} />
                    </div>
                    <span className="text-[11px] font-bold text-neutral-700">Easy Returns</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-neutral-600 mb-2">
                      <Truck size={18} />
                    </div>
                    <span className="text-[11px] font-bold text-neutral-700">Free Delivery</span>
                  </div>
                </div>
              </div>

              {/* App badges design footer */}
              <div className="pt-6 border-t border-neutral-200/60 flex items-center justify-center gap-3">
                <span className="text-[10px] font-bold text-neutral-400">Find us on</span>
                <div className="w-6 h-6 bg-neutral-200 rounded-md flex items-center justify-center text-[10px] font-black text-neutral-500">Play</div>
                <div className="w-6 h-6 bg-neutral-200 rounded-md flex items-center justify-center text-[10px] font-black text-neutral-500">App</div>
              </div>
            </div>

            {/* Right Side View: Dark Form Input */}
            <div className="w-full md:w-[55%] bg-black p-10 flex flex-col justify-center text-white">
              <div className="max-w-xs w-full mx-auto">
                <h3 className="text-2xl font-black mb-1">Login / Sign up</h3>
                <p className="text-neutral-400 text-xs font-medium mb-8 border-b-2 border-amber-500 pb-2 w-fit">Using OTP</p>

                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Enter Phone number / Email Id"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 px-4 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-green-500 transition-colors"
                  />
                  
                  {/* Action Event Trigger */}
                  <button 
                    onClick={() => { setIsLoggedIn(true); setShowAuthModal(false); }}
                    className="w-full bg-red-800/80 hover:bg-red-700 text-white font-extrabold text-sm py-3.5 rounded-xl transition-all shadow-md active:scale-[0.98]"
                  >
                    Continue
                  </button>
                </div>

                {/* Privacy and T&C text fields */}
                <p className="text-[10px] text-center text-neutral-500 mt-6 leading-relaxed">
                  By continuing, I accept Quick Store's <span className="underline cursor-pointer hover:text-neutral-300">Terms & Conditions</span> & <span className="underline cursor-pointer hover:text-neutral-300">Privacy Policy</span>.
                </p>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

function HeaderAction({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="flex flex-col items-center gap-1 group cursor-pointer select-none">
      <div className="text-neutral-400 group-hover:text-green-600 transition-colors flex items-center justify-center h-7">
        {icon}
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500 group-hover:text-green-600 transition-colors">
        {label}
      </span>
    </button>
  );
}