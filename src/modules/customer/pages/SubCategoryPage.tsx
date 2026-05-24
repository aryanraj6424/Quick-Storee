import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- TYPES (Production Practice) ---
interface SubCategoryItem {
  name: string;
  image: string;
}

interface CategoryData {
  bannerTitle: string;
  bannerImage: string;
  items: SubCategoryItem[];
}

// --- MOCK API DATA (Will be replaced by your real backend API) ---
const mockCategoryApi: Record<string, CategoryData> = {
  "Fresh": {
    bannerTitle: "FRUITS &\nVEGETABLES",
    bannerImage: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80",
    items: [
      { name: "View all", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=200" },
      { name: "Fresh vegetables", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=200" },
      { name: "Fresh fruits", image: "https://images.unsplash.com/photo-1571771894821-ad9961135b4e?auto=format&fit=crop&q=80&w=200" },
      { name: "Herbs & seasonings", image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=200" },
      { name: "Cuts & sprouts", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=200" },
      { name: "Exotic fruits & veggies", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=200" },
      { name: "Flowers & leaves", image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&q=80&w=200" },
      { name: "Organically grown", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=200" }
    ]
  },
  "Grocery": {
    bannerTitle: "KITCHEN\nESSENTIALS",
    bannerImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80",
    items: [
      { name: "View all", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=200" },
      { name: "Atta, Flours & Sooji", image: "https://images.unsplash.com/photo-1627484743206-8d697816fb4b?auto=format&fit=crop&q=80&w=200" },
      { name: "Rice & Rice Products", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=200" },
      { name: "Dals & Pulses", image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&q=80&w=200" },
      { name: "Cooking Oil & Ghee", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=200" },
      { name: "Salt, Sugar & Jaggery", image: "https://images.unsplash.com/photo-1518113179167-2f3b92850684?auto=format&fit=crop&q=80&w=200" },
      { name: "Masalas & Spices", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=200" },
      { name: "Dry Fruits", image: "https://images.unsplash.com/photo-1515276682443-4dcde6ec7a7e?auto=format&fit=crop&q=80&w=200" }
    ]
  },
  "Snacks": {
    bannerTitle: "SNACKS &\nMUNCHIES",
    bannerImage: "https://images.unsplash.com/photo-1599490659223-e1539e7244ec?auto=format&fit=crop&q=80",
    items: [
      { name: "View all", image: "https://images.unsplash.com/photo-1599490659223-e1539e7244ec?auto=format&fit=crop&q=80&w=200" },
      { name: "Chips & Crisps", image: "https://images.unsplash.com/photo-1566478989037-334571de4459?auto=format&fit=crop&q=80&w=200" },
      { name: "Biscuits & Cookies", image: "https://images.unsplash.com/photo-1558961309-dbdf71799f5a?auto=format&fit=crop&q=80&w=200" },
      { name: "Namkeen & Savouries", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=200" },
      { name: "Noodles & Pasta", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=200" },
      { name: "Chocolates", image: "https://images.unsplash.com/photo-1548590919-a81a1491752b?auto=format&fit=crop&q=80&w=200" },
      { name: "Cold Drinks", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200" }
    ]
  },
  "Personal Care": {
    bannerTitle: "BEAUTY &\nHYGIENE",
    bannerImage: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80",
    items: [
      { name: "View all", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=200" },
      { name: "Skin Care", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=200" },
      { name: "Hair Care", image: "https://images.unsplash.com/photo-1527799822367-a5da06d5c54c?auto=format&fit=crop&q=80&w=200" },
      { name: "Bath & Body", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=200" },
      { name: "Oral Care", image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=200" },
      { name: "Deos & Perfumes", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=200" }
    ]
  }
};

export function SubCategoryPage() {
  const { categoryName } = useParams();
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  const [currentData, setCurrentData] = useState<CategoryData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // --- SIMULATED API CALL ---
  useEffect(() => {
    setIsLoading(true);
    // Simulate network delay of 600ms
    const fetchCategoryInfo = setTimeout(() => {
      const fetchedData = categoryName && mockCategoryApi[categoryName] 
                          ? mockCategoryApi[categoryName] 
                          : mockCategoryApi["Fresh"];
      setCurrentData(fetchedData);
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(fetchCategoryInfo);
  }, [categoryName]);

  return (
    <div className="bg-white min-h-screen pb-20 max-w-md mx-auto relative shadow-2xl">
      
      {/* ================= HEADER BANNER ================= */}
      <div className="relative bg-gradient-to-r from-[#0b5d5b] to-[#128a42] pt-12 pb-6 px-4 rounded-b-[40px] shadow-sm overflow-hidden h-[180px]">
        <AnimatePresence mode="wait">
          {!isLoading && currentData && (
            <motion.div 
              key="bg-image"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              className="absolute right-0 bottom-0 w-2/3 h-full bg-cover bg-left mix-blend-luminosity" 
              style={{ backgroundImage: `url('${currentData.bannerImage}')` }} 
            />
          )}
        </AnimatePresence>
        
        {/* Top Controls */}
        <div className="flex justify-between items-center relative z-10 mb-6">
          <button 
            onClick={() => navigate('/')} 
            className="w-10 h-10 bg-white/90 backdrop-blur-md text-black rounded-full flex items-center justify-center hover:bg-white active:scale-95 transition-all shadow-sm"
          >
            <ArrowLeft size={20} strokeWidth={2.5}/>
          </button>
          <button className="w-10 h-10 bg-white/90 backdrop-blur-md text-black rounded-full flex items-center justify-center hover:bg-white active:scale-95 transition-all shadow-sm">
            <Search size={20} strokeWidth={2.5}/>
          </button>
        </div>
        
        {/* Banner Text */}
        <div className="relative z-10 w-[60%] h-[70px]">
          {isLoading ? (
            <div className="space-y-2">
              <div className="h-8 bg-white/20 rounded-md w-3/4 animate-pulse" />
              <div className="h-8 bg-white/20 rounded-md w-full animate-pulse" />
            </div>
          ) : (
            <motion.h1 
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-3xl font-black text-white uppercase leading-[0.9] tracking-tighter whitespace-pre-line drop-shadow-md"
            >
              {currentData?.bannerTitle}
            </motion.h1>
          )}
        </div>
      </div>

      {/* ================= SUB-CATEGORY GRID ================= */}
      <div className="px-5 pt-8">
        <h2 className="text-[17px] font-black text-[#1e3a8a] mb-5 flex items-center gap-2">
          Shop by category
          {isLoading && <div className="h-1.5 w-1.5 bg-[#1e3a8a] rounded-full animate-ping" />}
        </h2>
        
        <div className="grid grid-cols-4 gap-x-3 gap-y-6">
          <AnimatePresence mode="wait">
            {isLoading ? (
              // Skeleton Loaders
              [1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <motion.div 
                  key={`skel-${n}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-full aspect-square bg-neutral-100 rounded-2xl animate-pulse" />
                  <div className="w-3/4 h-3 bg-neutral-100 rounded animate-pulse mt-1" />
                </motion.div>
              ))
            ) : (
              // Actual Grid Items
              currentData?.items.map((sub, idx) => (
                <motion.button 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }} // Stagger effect
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(`/category/${categoryName || 'Fresh'}/${sub.name}`)}
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className="w-full aspect-square bg-[#f0f9f4] rounded-2xl flex items-center justify-center p-2.5 border border-transparent group-hover:border-green-300 transition-colors shadow-sm">
                    <img 
                      src={sub.image} 
                      alt={sub.name}
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" 
                    />
                  </div>
                  <span className="text-[11px] font-bold text-center text-[#1e3a8a] leading-tight">
                    {sub.name}
                  </span>
                </motion.button>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ================= PROMO BANNER ================= */}
      {!isLoading && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="px-5 mt-10 mb-8"
        >
          <div className="bg-[#fcf8ec] rounded-3xl p-5 relative overflow-hidden flex flex-col justify-center min-h-[140px] border border-amber-100/50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer active:scale-[0.98] transition-transform">
            <div className="relative z-10 w-2/3">
              <h3 className="text-lg font-black text-green-900 leading-tight mb-1">
                Fresh, water-rich<br/>summer veggies
              </h3>
              <p className="text-[10px] font-bold text-neutral-600 mb-4">Gourds and other seasonal favourites</p>
              <button className="bg-[#2c1514] text-white text-[11px] font-bold px-5 py-2.5 rounded-lg w-fit shadow-md">
                Shop now
              </button>
            </div>
            <div className="absolute -right-4 bottom-0 w-[55%] h-[95%] bg-contain bg-no-repeat bg-bottom mix-blend-multiply" style={{backgroundImage: "url('https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=300&h=300')"}} />
            <div className="absolute top-0 right-4 bg-[#689f38] text-white text-[9px] font-black px-2 py-1 rounded-b-md shadow-sm">Powered by fresho!</div>
          </div>
        </motion.div>
      )}

    </div>
  );
}