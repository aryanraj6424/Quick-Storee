import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, User, ChevronDown, Plus, Minus, Home, Grid, 
  ShoppingCart, Bell, MapPin, Heart, ListOrdered
} from 'lucide-react';
import { Card } from '@/src/components/shared/Card';
import { useOutletContext, useNavigate } from 'react-router-dom';

export function HomePage() {
  const { activeCategory, setActiveCategory } = useOutletContext<{ 
    activeCategory: string; 
    setActiveCategory: (cat: string) => void 
  }>();
  
  const navigate = useNavigate();

  // Helper function to handle routing and active state simultaneously
  const handleCategoryClick = (categoryName: string) => {
    setActiveCategory(categoryName);
    if (categoryName === 'All') {
      navigate('/');
    } else {
      navigate(`/category/${categoryName}`);
    }
  };

  // --- Data Models ---
  const topNavCategories = ['All', 'Fresh', 'Grocery', 'Electronics', 'Beauty', 'Personal Care'];

  // Section 1: Fresh (Horizontal Scroll)
  const freshItems = [
    { name: 'Fruits & Vegetables', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=200' },
    { name: 'Bakery & Butter', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=200' }, 
    { name: 'Dairy', image: 'https://images.unsplash.com/photo-1550583724-1255818c053b?auto=format&fit=crop&q=80&w=200' },
    { name: 'Eggs, Meat & Fish', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=200' },
  ];

  // Section 2: Grocery & Kitchen (Grid)
  const groceryItems = [
    { name: 'Atta, Rice, Oil & Dal', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=200' },
    { name: 'Masala', image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=200' },
    { name: 'Dry Fruits', image: 'https://images.unsplash.com/photo-1515276682443-4dcde6ec7a7e?auto=format&fit=crop&q=80&w=200' },
    { name: 'Packed Food', image: 'https://images.unsplash.com/photo-1599490659223-e1539e7244ec?auto=format&fit=crop&q=80&w=200' },
  ];

  // Section 3: Snacks & Drinks (Grid)
  const snacksItems = [
    { name: 'Tea, Coffee & More', image: 'https://images.unsplash.com/photo-1558961309-dbdf71799f5a?auto=format&fit=crop&q=80&w=200' },
    { name: 'Ice Creams & More', image: 'https://images.unsplash.com/photo-1570197781417-0cce3f3f2d29?auto=format&fit=crop&q=80&w=200' },
    { name: 'Frozen Food', image: 'https://images.unsplash.com/photo-1548590919-a81a1491752b?auto=format&fit=crop&q=80&w=200' },
    { name: 'Sweets & Cravings', image: 'https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&q=80&w=200' },
  ];

  // Section 4: Personal Care (Grid)
  const personalCareItems = [
    { name: 'Skin Care', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=200' },
    { name: 'Hair Care', image: 'https://images.unsplash.com/photo-1527799822367-a5da06d5c54c?auto=format&fit=crop&q=80&w=200' },
    { name: 'Bath & Body', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=200' },
    { name: 'Grooming Essentials', image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&q=80&w=200' },
  ];

  const products = [
    { name: 'Amul Taaza Toned Milk', price: 63, oldPrice: 65, unit: '1 L', tag: 'Dairy', image: 'https://images.unsplash.com/photo-1550583724-1255818c053b?auto=format&fit=crop&q=80&w=300' },
    { name: 'Aashirvaad Whole Wheat Atta', price: 249, oldPrice: 280, unit: '5 kg', tag: 'Grocery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=300' },
    { name: 'Fresh Cavendish Banana', price: 49, oldPrice: 60, unit: '1 kg', tag: 'Fruits', image: 'https://images.unsplash.com/photo-1571771894821-ad9961135b4e?auto=format&fit=crop&q=80&w=300' },
  ];

  return (
    <div className="bg-[#f8f9fa] min-h-screen font-sans antialiased pb-20 md:pb-0">
      
      {/* ==================== 1. MOBILE VIEW ==================== */}
      <div className="block md:hidden">
        
        {/* Top Categories Row (Horizontal Scroll) - Sticky below Mobile Navbar */}
        <div className="bg-white px-4 pt-3 pb-3 flex gap-6 overflow-x-auto no-scrollbar border-b border-neutral-100 shadow-sm mb-6 sticky top-[116px] z-40">
          {topNavCategories.map((cat, idx) => (
            <button 
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`text-[13px] font-bold whitespace-nowrap transition-colors relative
                ${activeCategory === cat || (idx === 0 && !activeCategory) 
                  ? 'text-[#0b5d5b]' 
                  : 'text-neutral-500'}`}
            >
              {cat}
              {(activeCategory === cat || (idx === 0 && !activeCategory)) && (
                <motion.div layoutId="mobileNav" className="absolute -bottom-[13px] left-0 right-0 h-[3px] bg-[#0b5d5b] rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        <div className="px-4 space-y-8">
          
          {/* Banner Section (Two side-by-side) */}
          <div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x">
              <div className="min-w-[85%] sm:min-w-[48%] snap-center bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10 w-2/3">
                  <h3 className="text-lg font-black leading-tight mb-1">Mega<br/>Grocery Sale</h3>
                  <p className="text-[11px] font-medium text-red-100 mb-3">Up to 50% OFF</p>
                  <button className="bg-white text-red-600 text-[11px] font-bold px-4 py-2 rounded-lg shadow-sm">
                    Order Now
                  </button>
                </div>
                <div className="absolute -right-4 bottom-0 w-[55%] h-[90%] bg-contain bg-no-repeat bg-bottom opacity-90" style={{backgroundImage: "url('https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&q=80&w=300&h=300&fit=crop')"}} />
              </div>
              
              <div className="min-w-[85%] sm:min-w-[48%] snap-center bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10 w-2/3">
                  <h3 className="text-lg font-black leading-tight mb-1">Fresh<br/>Arrivals</h3>
                  <p className="text-[11px] font-medium text-orange-100 mb-3">Direct from farms</p>
                  <button className="bg-white text-orange-600 text-[11px] font-bold px-4 py-2 rounded-lg shadow-sm">
                    Order Now
                  </button>
                </div>
                <div className="absolute -right-4 bottom-0 w-[55%] h-[90%] bg-contain bg-no-repeat bg-bottom opacity-90" style={{backgroundImage: "url('https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=300&h=300&fit=crop')"}} />
              </div>
            </div>
            {/* Carousel Dots */}
            <div className="flex justify-center gap-1.5 mt-3">
              <div className="w-4 h-1.5 bg-[#0b5d5b] rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-neutral-300 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-neutral-300 rounded-full"></div>
            </div>
          </div>

          {/* Section 1: Fresh (Horizontal) */}
          <div>
            <h3 className="text-[17px] font-bold text-neutral-900 mb-4 tracking-tight">Fresh</h3>
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {freshItems.map((item, idx) => (
                <CategoryCard key={idx} {...item} isHorizontal onClick={() => handleCategoryClick('Fresh')} />
              ))}
            </div>
          </div>

          {/* Section 2: Grocery & Kitchen (Grid) */}
          <div>
            <h3 className="text-[17px] font-bold text-neutral-900 mb-4 tracking-tight">Grocery & Kitchen</h3>
            <div className="grid grid-cols-4 gap-x-2 gap-y-4">
              {groceryItems.map((item, idx) => (
                <CategoryCard key={idx} {...item} onClick={() => handleCategoryClick('Grocery')} />
              ))}
            </div>
          </div>

          {/* Section 3: Snacks & Drinks (Grid) */}
          <div>
            <h3 className="text-[17px] font-bold text-neutral-900 mb-4 tracking-tight">Snacks & Drinks</h3>
            <div className="grid grid-cols-4 gap-x-2 gap-y-4">
              {snacksItems.map((item, idx) => (
                <CategoryCard key={idx} {...item} onClick={() => handleCategoryClick('Snacks')} />
              ))}
            </div>
          </div>

          {/* Section 4: Personal Care (Grid) */}
          <div className="pb-6">
            <h3 className="text-[17px] font-bold text-neutral-900 mb-4 tracking-tight">Personal Care</h3>
            <div className="grid grid-cols-4 gap-x-2 gap-y-4">
              {personalCareItems.map((item, idx) => (
                <CategoryCard key={idx} {...item} onClick={() => handleCategoryClick('Personal Care')} />
              ))}
            </div>
          </div>

        </div>

        {/* Mobile Fixed Bottom Navigation */}
        <div className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-md border-t border-neutral-100 flex justify-around items-center py-2 px-2 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.04)]">
          <NavItem icon={<Home size={22} />} label="Home" active />
          <NavItem icon={<Grid size={22} />} label="Categories" />
          <NavItem icon={<ListOrdered size={22} />} label="Orders" />
          <NavItem icon={<ShoppingCart size={22} />} label="Cart" badge={2} />
          <NavItem icon={<User size={22} />} label="Profile" />
        </div>
      </div>


      {/* ==================== 2. DESKTOP VIEW ==================== */}
      <div className="hidden md:block max-w-[1440px] mx-auto pb-24 bg-white">
        
        {/* Desktop Sticky Navbar Fix (top-[80px]) */}
        <div className="border-b border-neutral-200 bg-white/95 backdrop-blur-md sticky top-[80px] z-40 pt-4">
          <div className="px-6 flex gap-8 overflow-x-auto no-scrollbar">
            {topNavCategories.map((cat, idx) => (
              <button 
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`flex items-center gap-2 pb-4 text-[15px] font-bold transition-colors border-b-2 whitespace-nowrap
                  ${activeCategory === cat || (idx === 0 && !activeCategory) 
                    ? 'border-[#0b5d5b] text-[#0b5d5b]' 
                    : 'border-transparent text-neutral-500 hover:text-neutral-800'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 mt-10">
          
          {/* Desktop Dual Banners */}
          <div className="grid grid-cols-2 gap-6 mb-12">
            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-[24px] p-10 relative overflow-hidden flex flex-col justify-center text-white shadow-lg shadow-red-500/10">
              <div className="relative z-10 w-2/3">
                <h2 className="text-3xl font-black mb-2 uppercase tracking-tight">Mega Grocery Sale</h2>
                <p className="text-red-100 font-medium mb-6">Stock up your kitchen with up to 50% OFF.</p>
                <button className="bg-white text-red-600 font-bold px-8 py-3 rounded-xl hover:bg-neutral-50 transition-colors shadow-sm">
                  Order Now
                </button>
              </div>
              <div className="absolute right-0 bottom-0 w-[45%] h-full bg-cover bg-center opacity-90" style={{backgroundImage: "url('https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&q=80&w=600')"}} />
            </div>

            <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-[24px] p-10 relative overflow-hidden flex flex-col justify-center text-white shadow-lg shadow-orange-500/10">
              <div className="relative z-10 w-2/3">
                <h2 className="text-3xl font-black mb-2 uppercase tracking-tight">Fresh Arrivals</h2>
                <p className="text-orange-50 font-medium mb-6">Direct from local farms to your doorstep.</p>
                <button className="bg-white text-orange-600 font-bold px-8 py-3 rounded-xl hover:bg-neutral-50 transition-colors shadow-sm">
                  Order Now
                </button>
              </div>
              <div className="absolute right-0 bottom-0 w-[45%] h-full bg-cover bg-center opacity-90" style={{backgroundImage: "url('https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=600')"}} />
            </div>
          </div>

          {/* Categorized Desktop Grids */}
          <div className="space-y-12 mb-12">
            
            {/* Fresh */}
            <div>
              <h3 className="text-2xl font-black text-neutral-900 mb-6">Fresh</h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-x-4 gap-y-6">
                {freshItems.map((item, i) => (
                  <CategoryCard key={i} {...item} onClick={() => handleCategoryClick('Fresh')} />
                ))}
              </div>
            </div>

            {/* Grocery & Kitchen */}
            <div>
              <h3 className="text-2xl font-black text-neutral-900 mb-6">Grocery & Kitchen</h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-x-4 gap-y-6">
                {groceryItems.map((item, i) => (
                  <CategoryCard key={i} {...item} onClick={() => handleCategoryClick('Grocery')} />
                ))}
              </div>
            </div>

            {/* Snacks & Drinks */}
            <div>
              <h3 className="text-2xl font-black text-neutral-900 mb-6">Snacks & Drinks</h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-x-4 gap-y-6">
                {snacksItems.map((item, i) => (
                  <CategoryCard key={i} {...item} onClick={() => handleCategoryClick('Snacks')} />
                ))}
              </div>
            </div>

            {/* Personal Care */}
            <div>
              <h3 className="text-2xl font-black text-neutral-900 mb-6">Personal Care</h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-x-4 gap-y-6">
                {personalCareItems.map((item, i) => (
                  <CategoryCard key={i} {...item} onClick={() => handleCategoryClick('Personal Care')} />
                ))}
              </div>
            </div>

          </div>

          {/* Product Grid Desktop */}
          <div>
            <h3 className="text-2xl font-black text-neutral-900 mb-6">Bestsellers</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
              {products.map((item, idx) => (
                <ProductCard key={idx} {...item} />
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

// ==================== REUSABLE COMPONENTS ====================

function CategoryCard({ name, image, isHorizontal = false, onClick }: { name: string, image: string, isHorizontal?: boolean, onClick?: () => void }) {
  return (
    <motion.div 
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className={`flex flex-col items-center gap-2 cursor-pointer group ${isHorizontal ? 'min-w-[76px]' : ''}`}
    >
      <div className="w-full aspect-square rounded-2xl bg-[#eef2f5] flex items-center justify-center p-2.5 overflow-hidden shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] border border-neutral-100 group-hover:shadow-md transition-all duration-300">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" 
        />
      </div>
      <span className="text-[11px] md:text-[13px] font-bold text-center text-neutral-700 leading-tight group-hover:text-[#0b5d5b] transition-colors">
        {name}
      </span>
    </motion.div>
  );
}

function NavItem({ icon, label, active = false, badge }: { icon: any, label: string, active?: boolean, badge?: number }) {
  return (
    <div className={`flex flex-col items-center gap-1 w-[72px] cursor-pointer ${active ? 'text-[#0b5d5b]' : 'text-neutral-400 hover:text-neutral-600'}`}>
      <div className="relative">
        {icon}
        {badge && (
          <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
            {badge}
          </span>
        )}
      </div>
      <span className="text-[10px] font-bold">{label}</span>
    </div>
  );
}

function ProductCard({ name, price, oldPrice, unit, tag, image }: any) {
  const [quantity, setQuantity] = useState(0); 

  return (
    <Card className="p-0 border border-neutral-100/80 rounded-[20px] overflow-hidden hover:shadow-xl hover:shadow-teal-900/5 transition-all duration-300 bg-white h-full flex flex-col group">
      {/* Image Area */}
      <div className="relative bg-[#f4f6f8] pt-4 pb-2 px-4 flex items-center justify-center min-h-[140px] group-hover:bg-[#eef2f5] transition-colors">
         <img 
           src={image} 
           alt={name} 
           className="w-full h-[100px] object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" 
         />
         
         {/* Add Button */}
         <div className="absolute -bottom-4 right-3 z-10 bg-white rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-neutral-100 overflow-hidden">
           {quantity > 0 ? (
             <div className="flex items-center justify-between w-[76px] h-[34px] bg-[#0b5d5b] text-white px-1">
               <button onClick={() => setQuantity(prev => prev - 1)} className="p-1 active:scale-90 transition-transform">
                 <Minus size={14} strokeWidth={3} />
               </button>
               <span className="text-[13px] font-bold">{quantity}</span>
               <button onClick={() => setQuantity(prev => prev + 1)} className="p-1 active:scale-90 transition-transform">
                 <Plus size={14} strokeWidth={3} />
               </button>
             </div>
           ) : (
             <button 
               onClick={() => setQuantity(1)}
               className="w-[34px] h-[34px] flex items-center justify-center text-[#0b5d5b] hover:bg-teal-50 transition-colors"
             >
               <Plus size={18} strokeWidth={3} />
             </button>
           )}
         </div>
      </div>
      
      {/* Content Area */}
      <div className="p-3.5 pt-7 flex flex-col flex-grow text-left">
         {/* Price Tag */}
         <div className="flex items-center gap-1.5 mb-2.5">
           <span className="text-[#0b5d5b] text-sm font-black tracking-tight">
             ₹{price}
           </span>
           {oldPrice > price && (
             <span className="text-[11px] text-neutral-400 line-through font-semibold">₹{oldPrice}</span>
           )}
         </div>
         
         {/* Title & Unit */}
         <h4 className="text-[13px] font-bold text-neutral-800 line-clamp-2 leading-snug mb-1">
           {name}
         </h4>
         <span className="text-[11px] text-neutral-500 font-medium mt-auto block">
           {unit}
         </span>

         {/* Tag */}
         {tag && (
            <span className="text-[10px] text-[#0b5d5b] bg-teal-50/80 px-1.5 py-0.5 rounded w-fit mt-2 font-bold uppercase tracking-wider">
              {tag}
            </span>
         )}
      </div>
    </Card>
  );
}