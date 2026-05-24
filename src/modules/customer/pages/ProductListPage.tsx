import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Search, Filter, ArrowUpDown, ChevronDown, Clock, Plus, Minus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- TYPES (Production Practice) ---
interface Variant {
  weight: string;
  price: number;
  oldPrice: number;
}

interface Product {
  id: number;
  name: string;
  brand: string;
  image: string;
  discount: string;
  deliveryTime: string;
  variants: Variant[];
}

// --- MOCK API DATA (Will be replaced by your real backend API) ---
const mockApiData: Record<string, Product[]> = {
  "Fresh vegetables": [
    {
      id: 101,
      name: "Local Tomato",
      brand: "FRESHO!",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400",
      discount: "34% OFF",
      deliveryTime: "12 mins",
      variants: [
        { weight: "1 kg", price: 41, oldPrice: 82 },
        { weight: "500 g", price: 22, oldPrice: 40 },
        { weight: "2 kg", price: 78, oldPrice: 160 }
      ]
    },
    {
      id: 102,
      name: "Potato - New",
      brand: "FRESHO!",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400",
      discount: "29% OFF",
      deliveryTime: "12 mins",
      variants: [
        { weight: "1 kg", price: 24, oldPrice: 34 },
        { weight: "2 kg", price: 45, oldPrice: 65 },
        { weight: "5 kg", price: 110, oldPrice: 160 }
      ]
    },
    {
      id: 103,
      name: "Onion / Kanda",
      brand: "FRESHO!",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400",
      discount: "15% OFF",
      deliveryTime: "15 mins",
      variants: [
        { weight: "1 kg", price: 35, oldPrice: 42 },
        { weight: "2 kg", price: 65, oldPrice: 80 }
      ]
    }
  ]
};

export function ProductListPage() {
  const { categoryName, subCategoryName } = useParams();
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Local cart simulation (In production, this comes from Redux/Context/Zustand)
  const [cartDetails, setCartDetails] = useState({ totalItems: 0, totalPrice: 0 });

  // --- SIMULATED API CALL ---
  useEffect(() => {
    setIsLoading(true);
    // Simulate network delay of 800ms
    const fetchProducts = setTimeout(() => {
      const fetchedData = mockApiData[subCategoryName || "Fresh vegetables"] || mockApiData["Fresh vegetables"];
      setProducts(fetchedData);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(fetchProducts);
  }, [subCategoryName]);

  // Update floating cart logic
  const handleCartUpdate = (priceDiff: number, itemDiff: number) => {
    setCartDetails(prev => ({
      totalItems: prev.totalItems + itemDiff,
      totalPrice: prev.totalPrice + priceDiff
    }));
  };

  return (
    <div className="bg-[#f4f6f8] min-h-screen pb-24 max-w-md mx-auto shadow-2xl relative">
      
      {/* 1. STICKY TOP HEADER */}
      <header className="bg-gradient-to-r from-[#558a2c] to-[#689f38] text-white sticky top-0 z-50 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-3 p-3 pt-4">
          <button onClick={() => navigate(-1)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft size={24} strokeWidth={2.5}/>
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-black leading-tight drop-shadow-sm">{subCategoryName}</h1>
            <p className="text-[10px] text-green-50 font-medium tracking-wide flex items-center gap-1">
              Delivering to Noida, Sector 62 <ChevronDown size={10}/>
            </p>
          </div>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><Search size={20} strokeWidth={2.5}/></button>
        </div>

        {/* Horizontal Nav Tabs */}
        <div className="bg-white px-3 py-2.5 border-b flex gap-2.5 overflow-x-auto no-scrollbar shadow-sm">
           <button className="px-4 py-1.5 text-[11px] font-bold border border-neutral-200 rounded-lg bg-white text-neutral-500 hover:bg-neutral-50 whitespace-nowrap transition-colors">
             All {categoryName}
           </button>
           <button className="px-4 py-1.5 text-[11px] font-bold border-[1.5px] border-[#689f38] bg-[#f2f8ed] text-[#689f38] rounded-lg whitespace-nowrap shadow-sm">
             {subCategoryName}
           </button>
           <button className="px-4 py-1.5 text-[11px] font-bold border border-neutral-200 rounded-lg bg-white text-neutral-500 hover:bg-neutral-50 whitespace-nowrap transition-colors">
             Exotic Veggies
           </button>
        </div>
      </header>

      {/* 2. FILTER & SORT BAR */}
      <div className="flex justify-between items-center px-4 py-3 bg-white/80 backdrop-blur-md border-b sticky top-[110px] z-40">
        <span className="text-[11px] font-extrabold text-neutral-500 uppercase tracking-widest">
          {isLoading ? '-' : products.length} Items
        </span>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 border border-neutral-200 px-3 py-1.5 rounded-md text-[11px] font-bold bg-white text-neutral-700 hover:bg-neutral-50 shadow-sm transition-all active:scale-95">
            <ArrowUpDown size={12} strokeWidth={2.5}/> Sort
          </button>
          <button className="flex items-center gap-1.5 border border-neutral-200 px-3 py-1.5 rounded-md text-[11px] font-bold bg-white text-neutral-700 hover:bg-neutral-50 shadow-sm transition-all active:scale-95">
            <Filter size={12} strokeWidth={2.5}/> Filter
          </button>
        </div>
      </div>

      {/* 3. PRODUCT LIST AREA */}
      <div className="p-3 space-y-3">
        <AnimatePresence mode='wait'>
          {isLoading ? (
            // Skeleton Loader Display
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {[1, 2, 3].map((n) => <ProductSkeleton key={n} />)}
            </motion.div>
          ) : (
            // Actual Products Display
            <motion.div 
              key="content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              {products.map((product) => (
                <ProductRowItem 
                  key={product.id} 
                  product={product} 
                  onUpdateCart={handleCartUpdate} 
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. DYNAMIC FLOATING CART PREVIEW */}
      <AnimatePresence>
        {cartDetails.totalItems > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-[380px] bg-[#128a42] text-white p-3.5 rounded-2xl flex justify-between items-center shadow-[0_8px_30px_rgba(18,138,66,0.3)] z-50 cursor-pointer hover:bg-[#0f7a3a] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <ShoppingBag size={20} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-wider text-green-100">{cartDetails.totalItems} Items | ₹{cartDetails.totalPrice}</span>
                <span className="text-sm font-bold flex items-center gap-1">View Cart <ArrowLeft size={14} className="rotate-180"/></span>
              </div>
            </div>
            <div className="bg-white text-[#128a42] font-black px-4 py-2 rounded-xl text-sm">
              Checkout
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// --- SUB-COMPONENT: INDIVIDUAL PRODUCT ROW ---
function ProductRowItem({ product, onUpdateCart }: { product: Product, onUpdateCart: (priceDiff: number, itemDiff: number) => void }) {
  const [selectedVariant, setSelectedVariant] = useState<Variant>(product.variants[0]);
  const [qty, setQty] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Cart interaction logic
  const handleAdd = () => {
    setQty(1);
    onUpdateCart(selectedVariant.price, 1);
  };

  const handleIncrement = () => {
    setQty(q => q + 1);
    onUpdateCart(selectedVariant.price, 1);
  };

  const handleDecrement = () => {
    setQty(q => q - 1);
    onUpdateCart(-selectedVariant.price, -1);
  };

  return (
    <div className="bg-white p-3.5 rounded-2xl flex gap-4 border border-neutral-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] relative overflow-visible">
      
      {/* Discount Badge */}
      <div className="absolute top-0 left-0 bg-[#facc15] text-[#1e3a8a] text-[9px] font-black px-2.5 py-1 rounded-tl-2xl rounded-br-xl z-10 shadow-sm uppercase tracking-wider">
        {product.discount}
      </div>

      {/* Product Image Side */}
      <div className="w-[110px] shrink-0 flex flex-col items-center pt-4">
        <div className="w-full aspect-square bg-[#f9fafb] rounded-xl p-2 border border-neutral-100 mb-3 relative overflow-hidden group cursor-pointer">
          <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="text-[9px] font-bold text-green-700 bg-[#ebf5e9] px-2 py-1 rounded-md flex items-center gap-1 w-full justify-center">
          <Clock size={10} strokeWidth={3} /> {product.deliveryTime}
        </div>
      </div>

      {/* Details Side */}
      <div className="flex-1 flex flex-col justify-between py-1 relative">
        <div>
          <span className="text-[9px] font-black text-neutral-400 uppercase tracking-widest block mb-0.5">{product.brand}</span>
          <h3 className="text-[15px] font-bold text-neutral-800 leading-snug cursor-pointer hover:text-green-700 transition-colors">{product.name}</h3>
          
          {/* Custom Weight Selector (Dropdown Simulation) */}
          <div className="mt-3 relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`w-full border rounded-lg py-2 px-3 flex justify-between items-center text-[12px] font-bold transition-all ${isDropdownOpen ? 'border-green-600 bg-green-50 text-green-800' : 'border-neutral-200 text-neutral-700 bg-white hover:border-neutral-300'}`}
            >
              {selectedVariant.weight} 
              <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-green-700' : 'text-neutral-400'}`} />
            </button>
            
            {/* Dropdown Options */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute top-full left-0 w-full mt-1 bg-white border border-neutral-200 rounded-lg shadow-xl z-30 overflow-hidden"
                >
                  {product.variants.map((v: Variant, i: number) => (
                    <div 
                      key={i} 
                      onClick={() => { setSelectedVariant(v); setIsDropdownOpen(false); setQty(0); }}
                      className={`px-3 py-2 text-[12px] font-semibold cursor-pointer flex justify-between items-center ${selectedVariant.weight === v.weight ? 'bg-green-50 text-green-700' : 'hover:bg-neutral-50 text-neutral-700'}`}
                    >
                      <span>{v.weight}</span>
                      <span>₹{v.price}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Pricing & Add Button Area */}
        <div className="mt-5 pt-3 border-t border-dashed border-neutral-200 flex items-end justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-[17px] font-black text-neutral-900 leading-none">₹{selectedVariant.price}</span>
              <span className="text-xs text-neutral-400 line-through font-medium">₹{selectedVariant.oldPrice}</span>
            </div>
            <span className="text-[9px] font-extrabold text-green-600 mt-1 uppercase tracking-widest bg-green-50 px-1.5 py-0.5 rounded-sm w-fit">Har Din Sasta!</span>
          </div>

          {/* Add / Quantity Control */}
          <div className="w-[85px] h-9">
            {qty > 0 ? (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-[#128a42] text-white flex items-center justify-between h-full rounded-lg px-1 shadow-[0_4px_10px_rgba(18,138,66,0.2)]">
                <button onClick={handleDecrement} className="w-7 h-7 flex items-center justify-center active:scale-75 transition-transform"><Minus size={14} strokeWidth={3}/></button>
                <span className="text-sm font-black">{qty}</span>
                <button onClick={handleIncrement} className="w-7 h-7 flex items-center justify-center active:scale-75 transition-transform"><Plus size={14} strokeWidth={3}/></button>
              </motion.div>
            ) : (
              <button 
                onClick={handleAdd}
                className="w-full h-full bg-white border-[1.5px] border-[#128a42] text-[#128a42] font-black rounded-lg text-sm shadow-sm hover:bg-[#ebf5e9] transition-colors uppercase tracking-wide active:scale-95"
              >
                Add
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENT: LOADING SKELETON ---
function ProductSkeleton() {
  return (
    <div className="bg-white p-3.5 rounded-2xl flex gap-4 border border-neutral-100 shadow-sm animate-pulse">
      <div className="w-[110px] shrink-0 flex flex-col items-center pt-4">
        <div className="w-full aspect-square bg-neutral-200 rounded-xl mb-3" />
        <div className="w-20 h-5 bg-neutral-200 rounded-md" />
      </div>
      <div className="flex-1 flex flex-col justify-between py-1">
        <div>
          <div className="w-16 h-3 bg-neutral-200 rounded mb-2" />
          <div className="w-3/4 h-5 bg-neutral-200 rounded mb-4" />
          <div className="w-full h-9 bg-neutral-100 rounded-lg" />
        </div>
        <div className="mt-5 pt-3 border-t border-neutral-100 flex items-end justify-between">
          <div className="space-y-2">
            <div className="w-16 h-5 bg-neutral-200 rounded" />
            <div className="w-20 h-3 bg-neutral-100 rounded" />
          </div>
          <div className="w-[85px] h-9 bg-neutral-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
}