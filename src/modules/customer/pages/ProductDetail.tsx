import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, CheckCircle, Info } from 'lucide-react';

export function ProductDetailSheet({ product, onClose }: any) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {/* Overlay */}
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 z-[100] backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Sheet Container */}
      <motion.div 
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-5 z-[101] max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 bg-neutral-100 p-2 rounded-full">
          <X size={20}/>
        </button>
        
        {/* Product Image */}
        <div className="w-full h-64 flex items-center justify-center p-4">
          <img src={product.image} className="h-full object-contain mix-blend-multiply" alt={product.name} />
        </div>

        {/* Content */}
        <div className="space-y-4">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">{product.brand || "FRESHO!"}</span>
          <h2 className="text-2xl font-black text-neutral-900 leading-tight">{product.name}</h2>
          
          <div className="flex items-center gap-3">
             <span className="text-2xl font-black text-[#128a42]">₹{product.price || 40}</span>
             <span className="text-sm text-neutral-400 line-through">₹{product.oldPrice || 80}</span>
             <span className="bg-yellow-100 text-yellow-700 text-[10px] font-black px-2 py-1 rounded">34% OFF</span>
          </div>

          {/* Pack Size Selector */}
          <div className="flex gap-2">
            {["500g", "1kg", "5kg"].map((size) => (
              <button key={size} className="border border-neutral-200 px-4 py-2 rounded-lg text-xs font-bold hover:border-green-600 transition-colors">
                {size}
              </button>
            ))}
          </div>

          {/* Description Section */}
          <div className="bg-neutral-50 p-4 rounded-xl space-y-2">
            <h4 className="font-bold text-sm flex items-center gap-2"><Info size={16}/> Product Description</h4>
            <p className="text-xs text-neutral-600 leading-relaxed">
              This high-quality product is sourced directly from farms. It is processed in hygienic conditions 
              to ensure maximum freshness and nutritional value. Best before 6 months from packaging.
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-700">
              <CheckCircle size={14} className="text-green-600"/> 100% Organic certified
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-700">
              <CheckCircle size={14} className="text-green-600"/> Direct from farm
            </div>
          </div>
        </div>

        {/* Add to Cart Button */}
        <div className="mt-8 pb-4">
          <button className="w-full bg-[#128a42] text-white py-4 rounded-2xl font-black text-lg shadow-lg active:scale-95 transition-transform">
            Add to Basket
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}