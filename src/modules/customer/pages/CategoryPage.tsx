// // src/pages/CategoryPage.tsx
// import { useParams } from 'react-router-dom';
// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Plus, Minus } from 'lucide-react';
// import { Card } from '@/src/components/shared/Card';

// // Dummy Data - Isse aap baad mein API/Global store se replace kar sakte hain
// const categoryData: any = {
//   "Fresh": {
//     subs: ["Fruits & Vegetables", "Bakery & Butter", "Dairy", "Eggs, Meat & Fish"],
//     products: [
//       { id: 1, name: "Coriander Leaves", price: 40, unit: "100 g", image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=300" },
//       { id: 2, name: "Tomato Local", price: 61, unit: "500 g", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300" }
//     ]
//   },
//   "Grocery": {
//     subs: ["Atta, Rice, Oil & Dal", "Masala", "Dry Fruits", "Packed Food"],
//     products: [
//       { id: 3, name: "Whole Wheat Atta", price: 249, unit: "5 kg", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300" }
//     ]
//   }
// };

// export function CategoryPage() {
//   const { categoryName } = useParams(); // URL se "Fresh" ya "Grocery" uthayega
//   const data = categoryData[categoryName || "Fresh"] || categoryData["Fresh"];
//   const [activeSub, setActiveSub] = useState(data.subs[0]);

//   return (
//     <div className="flex h-[calc(100vh-120px)] bg-white overflow-hidden">
      
//       {/* Left Sidebar */}
//       <div className="w-[85px] md:w-[240px] bg-[#f5f6f8] overflow-y-auto no-scrollbar border-r border-neutral-200">
//         {data.subs.map((sub: string) => (
//           <button
//             key={sub}
//             onClick={() => setActiveSub(sub)}
//             className={`w-full flex flex-col md:flex-row items-center p-3 gap-2 border-l-4 ${activeSub === sub ? 'border-[#ff1e56] bg-white' : 'border-transparent'}`}
//           >
//             <span className={`text-[10px] md:text-sm font-bold ${activeSub === sub ? 'text-[#ff1e56]' : 'text-neutral-600'}`}>
//               {sub}
//             </span>
//           </button>
//         ))}
//       </div>

//       {/* Right Product Grid */}
//       <div className="flex-1 overflow-y-auto p-4">
//         <h2 className="text-xl font-black mb-4">{activeSub}</h2>
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//           {data.products.map((p: any) => (
//             <ProductCard key={p.id} {...p} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // Product Card Component (Zepto style)
// function ProductCard({ name, price, unit, image }: any) {
//   const [qty, setQty] = useState(0);
//   return (
//     <Card className="p-3 rounded-2xl flex flex-col border border-neutral-100 shadow-sm">
//       <img src={image} className="h-24 object-contain mx-auto mb-2" />
//       <h4 className="text-xs font-bold text-neutral-800 line-clamp-2">{name}</h4>
//       <p className="text-[10px] text-neutral-500 mb-2">{unit}</p>
//       <div className="flex justify-between items-center mt-auto">
//         <span className="font-black text-sm">₹{price}</span>
//         {qty > 0 ? (
//           <div className="flex items-center gap-2 bg-[#ff1e56] text-white rounded-lg px-2 py-1">
//             <button onClick={() => setQty(qty - 1)}><Minus size={12} /></button>
//             <span className="text-xs font-bold">{qty}</span>
//             <button onClick={() => setQty(qty + 1)}><Plus size={12} /></button>
//           </div>
//         ) : (
//           <button onClick={() => setQty(1)} className="border border-[#ff1e56] text-[#ff1e56] px-3 py-1 rounded-lg text-[10px] font-black">ADD</button>
//         )}
//       </div>
//     </Card>
//   );
// }




import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { Card } from '@/src/components/shared/Card';
import { ProductDetailSheet } from './ProductDetail'; // Naya component import

const categoryData: any = {
  "Fresh": {
    subs: ["Fruits & Vegetables", "Bakery & Butter", "Dairy", "Eggs, Meat & Fish"],
    products: [
      { id: 1, name: "Coriander Leaves", price: 40, unit: "100 g", image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=300" },
      { id: 2, name: "Tomato Local", price: 61, unit: "500 g", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300" }
    ]
  },
  "Grocery": {
    subs: ["Atta, Rice, Oil & Dal", "Masala", "Dry Fruits", "Packed Food"],
    products: [
      { id: 3, name: "Whole Wheat Atta", price: 249, unit: "5 kg", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300" }
    ]
  }
};

export function CategoryPage() {
  const { categoryName } = useParams();
  const data = categoryData[categoryName || "Fresh"] || categoryData["Fresh"];
  const [activeSub, setActiveSub] = useState(data.subs[0]);
  
  // Modal ke liye state
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="flex h-[calc(100vh-120px)] bg-white overflow-hidden relative">
      
      {/* Left Sidebar */}
      <div className="w-[85px] md:w-[240px] bg-[#f5f6f8] overflow-y-auto no-scrollbar border-r border-neutral-200">
        {data.subs.map((sub: string) => (
          <button
            key={sub}
            onClick={() => setActiveSub(sub)}
            className={`w-full flex flex-col md:flex-row items-center p-3 gap-2 border-l-4 ${activeSub === sub ? 'border-[#ff1e56] bg-white' : 'border-transparent'}`}
          >
            <span className={`text-[10px] md:text-sm font-bold ${activeSub === sub ? 'text-[#ff1e56]' : 'text-neutral-600'}`}>
              {sub}
            </span>
          </button>
        ))}
      </div>

      {/* Right Product Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <h2 className="text-xl font-black mb-4">{activeSub}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {data.products.map((p: any) => (
            // Product card par click karne par sheet open hogi
            <div key={p.id} onClick={() => setSelectedProduct(p)}>
              <ProductCard {...p} />
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal (Sheet) Integration */}
      {selectedProduct && (
        <ProductDetailSheet 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}

// Product Card Component (Zepto style)
function ProductCard({ name, price, unit, image }: any) {
  const [qty, setQty] = useState(0);
  
  return (
    <Card className="p-3 rounded-2xl flex flex-col border border-neutral-100 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
      <img src={image} className="h-24 object-contain mx-auto mb-2" />
      <h4 className="text-xs font-bold text-neutral-800 line-clamp-2">{name}</h4>
      <p className="text-[10px] text-neutral-500 mb-2">{unit}</p>
      <div className="flex justify-between items-center mt-auto" onClick={(e) => e.stopPropagation()}>
        <span className="font-black text-sm">₹{price}</span>
        {qty > 0 ? (
          <div className="flex items-center gap-2 bg-[#ff1e56] text-white rounded-lg px-2 py-1">
            <button onClick={() => setQty(qty - 1)}><Minus size={12} /></button>
            <span className="text-xs font-bold">{qty}</span>
            <button onClick={() => setQty(qty + 1)}><Plus size={12} /></button>
          </div>
        ) : (
          <button onClick={() => setQty(1)} className="border border-[#ff1e56] text-[#ff1e56] px-3 py-1 rounded-lg text-[10px] font-black">ADD</button>
        )}
      </div>
    </Card>
  );
}