import { useState } from 'react';
import { 
  ShoppingBag, Minus, Plus, ArrowRight, Wallet, 
  MapPin, ChevronRight, AlertTriangle, X, Check, Ticket, Percent, CreditCard
} from 'lucide-react';
import { Card } from '@/src/components/shared/Card';
import { Link } from 'react-router-dom';

export function CartPage() {
  // --- Cart Items State ---
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Knorr Pizza & Pasta Sauce', price: 53, oldPrice: 60, qty: 1, vol: '200 g', category: 'Sauces' },
  ]);

  // --- "Did You Forget?" Cross-Sell State ---
  const [suggestions, setSuggestions] = useState([
    { id: 101, name: 'Amul Diced Cheese Blend', price: 375, oldPrice: 400, vol: '200 g × 3', image: 'https://images.unsplash.com/photo-1552767059-ce182ead6c1b?auto=format&fit=crop&w=150' },
    { id: 102, name: 'Snapin Oregano Seasoning', price: 9, oldPrice: 10, vol: '10 g', image: 'https://images.unsplash.com/photo-1608797178974-15b35a61d121?auto=format&fit=crop&w=150' },
    { id: 103, name: 'Keya Pizza Oregano Spice', price: 53, oldPrice: 60, vol: '40 g', image: 'https://images.unsplash.com/photo-1532134204124-7389470c2f88?auto=format&fit=crop&w=150' },
  ]);

  // --- Address State Panel ---
  const [addresses, setAddresses] = useState([
    { id: 1, tag: 'Home', name: 'Aryan Raj', text: 'A-216, 3rd floor, Gali no 27 Block A new ashok nagar, Delhi', pin: '110096' },
    { id: 2, tag: 'Work', name: 'Aryan Raj', text: 'Tech Tower, Floor 4, Suite 12, Indiranagar, Bengaluru', pin: '560038' }
  ]);
  const [selectedAddress, setSelectedAddress] = useState<any>(null); 
  const [showAddressDrawer, setShowAddressDrawer] = useState(false);

  // --- Payment Drawer & Method States ---
  const [showPaymentDrawer, setShowPaymentDrawer] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI'>('UPI');
  const [selectedUpiApp, setSelectedUpiApp] = useState<string>('GPay');

  // --- Dynamic Mobile Responsive Coupon State ---
  const [selectedCoupon, setSelectedCoupon] = useState<string>('NONE');
  const [couponDiscount, setCouponDiscount] = useState<number>(0);

  const availableCoupons = [
    { code: 'NONE', label: 'No Coupon Applied', minCart: 0, discount: 0 },
    { code: 'QS50', label: 'Flat ₹50 OFF (Orders above ₹299)', minCart: 299, discount: 50 },
    { code: 'QS100', label: 'Flat ₹100 OFF (Orders above ₹600)', minCart: 600, discount: 100 }
  ];

  // --- Quantity Increments Core Handler ---
  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prevItems => {
      const updated = prevItems
        .map(item => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter(item => item.qty > 0);
      
      const currentSubtotal = updated.reduce((acc, curr) => acc + curr.price * curr.qty, 0);
      const activeCpn = availableCoupons.find(c => c.code === selectedCoupon);
      if (activeCpn && currentSubtotal < activeCpn.minCart) {
        setSelectedCoupon('NONE');
        setCouponDiscount(0);
      }
      return updated;
    });
  };

  const handleAddSuggestionToCart = (item: any) => {
    const existing = cartItems.find(c => c.id === item.id);
    if (existing) {
      updateQuantity(item.id, 1);
    } else {
      setCartItems([...cartItems, { ...item, qty: 1, category: 'Suggestions' }]);
    }
  };

  const handleApplyCoupon = (code: string) => {
    const targetCpn = availableCoupons.find(c => c.code === code);
    if (!targetCpn) return;

    if (itemTotal < targetCpn.minCart) {
      alert(`Minimum cart value ₹${targetCpn.minCart} honi chahiye.`);
      setSelectedCoupon('NONE');
      setCouponDiscount(0);
      return;
    }

    setSelectedCoupon(code);
    setCouponDiscount(targetCpn.discount);
  };

  // --- Real-Time Billing Calculations ---
  const itemTotal = cartItems.reduce((acc, curr) => acc + curr.price * curr.qty, 0);
  const itemOldTotal = cartItems.reduce((acc, curr) => acc + (curr.oldPrice || curr.price) * curr.qty, 0);
  
  const handlingFee = itemTotal > 0 ? 8 : 0;
  const smallCartFee = itemTotal > 0 && itemTotal < 99 ? 20 : 0;
  const deliveryFee = itemTotal > 99 || itemTotal === 0 ? 0 : 30;
  const gstCharges = itemTotal > 0 ? 9 : 0;
  
  const totalToPay = Math.max(0, itemTotal + handlingFee + smallCartFee + deliveryFee + gstCharges - couponDiscount);

  return (
    <div className="bg-[#f4f6f9] min-h-screen pb-40 font-sans antialiased text-left selection:bg-green-100">
      <div className="max-w-7xl mx-auto px-4 py-6">
        
        {/* Page Main Header Title Banner */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-green-600/10 flex items-center justify-center text-green-600 shrink-0">
            <ShoppingBag size={22} />
          </div>
          <div>
            <h1 className="text-xl font-black text-neutral-900 tracking-tight">Review Cart Items</h1>
            <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">{cartItems.reduce((a,c) => a + c.qty, 0)} items in basket</p>
          </div>
        </div>

        {/* Workspace Matrix Grid Context Split layouts */}
        <div className="flex flex-col lg:flex-row items-start gap-6">
          
          {/* LEFT WRAPPER WORKSPACE: PRODUCT ITEMS CARD ROW STRIPS */}
          <div className="flex-1 w-full space-y-4">
            
            {/* Primary Cart Card Row Items Wrapper */}
            <div className="bg-white rounded-2xl border border-neutral-200/60 p-4 shadow-sm">
              <div className="divide-y divide-neutral-100">
                {cartItems.length === 0 ? (
                  <div className="p-8 text-center text-neutral-400">
                    <ShoppingBag size={36} className="mx-auto mb-2 text-neutral-200" />
                    <p className="text-sm font-bold">Aapka cart khali hai.</p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <div className="w-12 h-12 bg-neutral-50 rounded-xl overflow-hidden shrink-0 border p-1 flex items-center justify-center">
                          <img src={`https://picsum.photos/seed/${item.id + 40}/100/100`} className="max-h-full max-w-full object-contain" alt="" />
                        </div>
                        <div className="truncate min-w-0">
                          <h4 className="text-xs font-bold text-neutral-900 truncate">{item.name}</h4>
                          <span className="text-[10px] text-neutral-400 font-semibold block mt-0.5">{item.vol}</span>
                        </div>
                      </div>
                      
                      {/* Counter UI Fix (Text-white code leak issue permanent clean reset) */}
                      <div className="flex items-center gap-3 bg-[#689f38] text-white px-2.5 py-1 rounded-xl shrink-0 shadow-sm">
                        <button onClick={() => updateQuantity(item.id, -1)} className="hover:opacity-80 transition-all p-1">
                          <Minus size={11} strokeWidth={3} />
                        </button>
                        <span className="text-xs font-black w-4 text-center select-none">{item.qty}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="hover:opacity-80 transition-all p-1">
                          <Plus size={11} strokeWidth={3} />
                        </button>
                      </div>

                      <div className="w-16 text-right shrink-0">
                        <p className="text-[10px] text-neutral-400 line-through">₹{item.oldPrice * item.qty}</p>
                        <p className="text-xs font-black text-neutral-900">₹{item.price * item.qty}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* DYNAMIC SELECTED MOBILES-COMPATIBLE DROPDOWN MATRIX FOR THE OFFERS UNIT */}
            <div className="bg-white rounded-2xl border border-neutral-200/60 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-50 pb-2">
                <div className="flex items-center gap-2 text-neutral-800">
                  <Ticket size={16} className="text-blue-600" />
                  <h4 className="text-xs font-black uppercase tracking-wider">Select Store Coupons</h4>
                </div>
                {selectedCoupon !== 'NONE' && (
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    ₹{couponDiscount} Saved
                  </span>
                )}
              </div>
              
              {/* Native styling parameters applied to guarantee 100% mobile viewport width layouts */}
              <div className="relative w-full">
                <select 
                  value={selectedCoupon}
                  onChange={(e) => handleApplyCoupon(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 text-neutral-800 rounded-xl p-3 text-xs font-bold outline-none cursor-pointer appearance-none focus:border-blue-500 focus:bg-white transition-all"
                >
                  {availableCoupons.map((cpn) => (
                    <option key={cpn.code} value={cpn.code} disabled={cpn.code !== 'NONE' && itemTotal < cpn.minCart}>
                      {cpn.label} {cpn.code !== 'NONE' && itemTotal < cpn.minCart ? ' 🔒 (Locked)' : ''}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-xs text-neutral-400 font-bold">❯</div>
              </div>
            </div>

            {/* CROSS-SELL CAROUSEL STRIPS */}
            <div className="bg-white rounded-2xl border border-neutral-200/60 p-4 shadow-sm space-y-3">
              <h3 className="text-xs font-black text-neutral-800 uppercase tracking-wider border-b border-neutral-50 pb-2">Did you forget?</h3>
              <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                {suggestions.map((prod) => (
                  <div key={prod.id} className="min-w-[125px] max-w-[125px] flex flex-col justify-between p-2 border border-neutral-100 rounded-xl bg-neutral-50/40 relative">
                    <button 
                      onClick={() => handleAddSuggestionToCart(prod)}
                      className="absolute top-1.5 right-1.5 bg-white text-blue-600 border border-blue-100 w-6 h-6 rounded-full flex items-center justify-center shadow-sm hover:bg-blue-50 transition-colors z-10"
                    >
                      <Plus size={13} strokeWidth={3} />
                    </button>
                    <div className="w-full aspect-square bg-white rounded-lg p-1 flex items-center justify-center mb-2 overflow-hidden">
                      <img src={prod.image} className="max-h-full max-w-full object-contain" alt="" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-neutral-800 line-clamp-2 leading-tight min-h-[2rem]">{prod.name}</h4>
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className="text-xs font-black text-neutral-900">₹{prod.price}</span>
                        <span className="text-[9px] text-neutral-400 line-through font-medium">₹{prod.oldPrice}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cancellation Notice Alert Box element info block layout */}
            <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-4 flex items-start gap-3">
              <AlertTriangle className="text-amber-600 mt-0.5 shrink-0" size={16} />
              <p className="text-[11px] text-amber-800/90 font-medium leading-relaxed">
                <span className="font-black uppercase tracking-wider block mb-0.5">Cancellation Policy Framework</span>
                Production notice: Orders cannot be cancelled or modified once packed by the local store operators.
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: DETAILED BILL BREAKDOWN RECEIPT PANEL */}
          <div className="w-full lg:w-[360px] space-y-4 lg:sticky lg:top-24">
            
            <Card className="p-5 bg-white border border-neutral-200/60 rounded-2xl shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-wider text-neutral-400 mb-4 border-b border-neutral-100 pb-2">Bill Details</h3>
              <div className="space-y-3 text-xs font-semibold text-neutral-700">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-500">Item Total</span>
                  <div className="space-x-1.5">
                    <span className="text-neutral-400 line-through font-medium">₹{itemOldTotal}</span>
                    <span className="text-neutral-900 font-extrabold">₹{itemTotal}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-neutral-500">Handling Fee</span>
                  <span className="text-neutral-900 font-extrabold">₹{handlingFee}</span>
                </div>

                {smallCartFee > 0 && (
                  <div className="flex justify-between items-center text-neutral-800">
                    <span>Small Cart Fee</span>
                    <span className="font-extrabold">₹{smallCartFee}</span>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <span className="text-neutral-500">Delivery Partner Fee</span>
                  <span className={deliveryFee === 0 ? "text-green-600 font-black" : "text-neutral-900 font-extrabold"}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-neutral-500">GST and Charges</span>
                  <span className="text-neutral-900 font-extrabold">₹{gstCharges}</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between items-center text-emerald-600 font-bold bg-emerald-50/60 p-2 rounded-xl">
                    <span className="flex items-center gap-1"><Percent size={13} /> Coupon Discount ({selectedCoupon})</span>
                    <span>- ₹{couponDiscount}</span>
                  </div>
                )}

                <div className="pt-3 border-t border-neutral-200 flex justify-between items-center text-neutral-900 font-black text-sm">
                  <span>To Pay</span>
                  <span className="text-base font-black text-neutral-950">₹{totalToPay}</span>
                </div>
              </div>
            </Card>

            {/* Dynamic Interactive checkout payment mode layout panel details info text row strip */}
            <div className="bg-white border border-neutral-200/60 rounded-2xl p-4 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-sm shrink-0">💳</div>
                <div>
                  <span className="text-[9px] font-black text-neutral-400 uppercase block leading-none">Payment Route Method</span>
                  <p className="text-xs font-black text-neutral-800 mt-1">
                    {paymentMethod === 'UPI' ? `UPI: (${selectedUpiApp})` : 'Pay on Delivery / COD'}
                  </p>
                </div>
              </div>
              <button onClick={() => setShowPaymentDrawer(true)} className="text-[11px] font-black text-blue-600 uppercase tracking-wider hover:text-blue-700">Change</button>
            </div>

          </div>

        </div>
      </div>

      {/* ==================== GLOBAL FIXED FLOATING CHEKOUT BASEBAR ==================== */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200/80 p-4 z-40 shadow-2xl">
        <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div className="flex items-start gap-3 text-left">
            <div className="w-5 h-5 text-blue-600 mt-0.5 shrink-0">📍</div>
            <div>
              <p className="text-xs font-black text-neutral-800 leading-none">
                {selectedAddress ? `Delivering to ${selectedAddress.tag}` : 'Where would you like us to deliver this order?'}
              </p>
              <span className="text-[11px] text-neutral-400 font-medium truncate max-w-xs block mt-1.5">
                {selectedAddress ? `${selectedAddress.text}` : 'Please choose active coordinates target mapping route from saved options below.'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 sm:w-auto w-full">
            <button 
              onClick={() => setShowAddressDrawer(true)}
              className="flex-1 sm:flex-initial bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-black text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all"
            >
              {selectedAddress ? 'Change Address' : 'Select Address'}
            </button>
            <button 
              disabled={cartItems.length === 0 || !selectedAddress}
              onClick={() => {
                if(!selectedAddress) return;
                setShowPaymentDrawer(true);
              }}
              className="flex-1 sm:flex-initial bg-blue-600 hover:bg-blue-700 disabled:bg-neutral-200 disabled:text-neutral-400 text-white font-black text-xs uppercase tracking-wider py-3.5 px-8 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <span>Place Order & Pay</span> <ArrowRight size={14} strokeWidth={2.5} />
            </button>
          </div>

        </div>
      </div>

      {/* ==================== ADDRESS SWITCHER DRAWER PANEL SHEET ==================== */}
      {showAddressDrawer && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end animate-fade-in">
          <div className="absolute inset-0" onClick={() => setShowAddressDrawer(false)} />
          <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between p-6 animate-slide-in-right z-50">
            <div>
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4 mb-6">
                <div className="flex items-center gap-2 text-neutral-800">
                  <MapPin size={20} className="text-green-600" />
                  <h3 className="text-lg font-black tracking-tight">Choose Delivery Address</h3>
                </div>
                <button onClick={() => setShowAddressDrawer(false)} className="text-neutral-400 p-1 bg-neutral-100 rounded-full"><X size={18} /></button>
              </div>

              <div className="space-y-4 overflow-y-auto max-h-[70vh]">
                {addresses.map((addr) => (
                  <div 
                    key={addr.id}
                    onClick={() => { setSelectedAddress(addr); setShowAddressDrawer(false); }}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-start justify-between ${selectedAddress?.id === addr.id ? 'bg-green-50/40 border-green-500 shadow-sm' : 'bg-white border-neutral-200 hover:bg-neutral-50'}`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${selectedAddress?.id === addr.id ? 'bg-green-600 text-white' : 'bg-neutral-100 text-neutral-500'}`}>{addr.tag}</span>
                        <span className="text-xs font-extrabold text-neutral-800">{addr.name}</span>
                      </div>
                      <p className="text-xs text-neutral-500 font-medium leading-relaxed">{addr.text}</p>
                    </div>
                    {selectedAddress?.id === addr.id && <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white shrink-0 mt-0.5"><Check size={11} strokeWidth={3} /></div>}
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => alert('Add Address redirect window active...')} className="w-full bg-neutral-900 text-white text-xs font-black uppercase tracking-widest py-3.5 rounded-xl transition-colors mt-4">+ Add New Route Address Card</button>
          </div>
        </div>
      )}

      {/* ==================== NEW DYNAMIC PAYMENT INTERACTIVE OPTIONS DRAWER ==================== */}
      {showPaymentDrawer && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end animate-fade-in">
          <div className="absolute inset-0" onClick={() => setShowPaymentDrawer(false)} />
          <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between p-6 animate-slide-in-right z-50">
            
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <div>
                  <h3 className="text-lg font-black text-neutral-800 tracking-tight">Payment Options</h3>
                  <p className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider mt-0.5">Total Payable Bill: ₹{totalToPay}</p>
                </div>
                <button onClick={() => setShowPaymentDrawer(false)} className="text-neutral-400 p-1 bg-neutral-100 rounded-full"><X size={18} /></button>
              </div>

              {/* 1. PAY ON DELIVERY BLOCK SECTION */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-1">Pay on Delivery</h4>
                <div 
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${paymentMethod === 'COD' ? 'bg-green-50/40 border-green-500' : 'bg-white border-neutral-200 hover:bg-neutral-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💵</span>
                    <div className="text-left">
                      <p className="text-xs font-black text-neutral-800">Cash/Pay on Delivery</p>
                      <p className="text-[11px] text-neutral-400 font-medium">Pay cash at the time of delivery.</p>
                    </div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'COD' ? 'border-green-600 bg-green-600 text-white' : 'border-neutral-300 bg-white'}`}>
                    {paymentMethod === 'COD' && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                </div>
              </div>

              {/* 2. MORE DIGITAL PAYMENT OPTIONS SECTION (UPI CHOOSER MATRIX) */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-1">Digital UPI Apps Instant Route</h4>
                <div 
                  onClick={() => setPaymentMethod('UPI')}
                  className={`p-4 rounded-xl border space-y-4 cursor-pointer transition-colors ${paymentMethod === 'UPI' ? 'bg-green-50/20 border-green-500' : 'bg-white border-neutral-200'}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">⚡</span>
                      <p className="text-xs font-black text-neutral-800">Pay via Instant UPI Apps</p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'UPI' ? 'border-green-600 bg-green-600 text-white' : 'border-neutral-300 bg-white'}`}>
                      {paymentMethod === 'UPI' && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                  </div>

                  {/* Render app grid switcher parameters if context state matches UPI */}
                  {paymentMethod === 'UPI' && (
                    <div className="grid grid-cols-3 gap-2 pt-2 animate-fade-in">
                      {['GPay', 'PhonePe', 'Paytm'].map((app) => (
                        <div 
                          key={app}
                          onClick={(e) => { e.stopPropagation(); setSelectedUpiApp(app); }}
                          className={`p-3 border rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all ${selectedUpiApp === app ? 'bg-white border-blue-500 shadow-sm font-black text-blue-600' : 'bg-neutral-50 text-neutral-600 font-bold border-neutral-200'}`}
                        >
                          <span className="text-xs">{app}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sticky Execution trigger block logic element node */}
            <button 
              onClick={() => {
                alert(`Order Success! Status: [Method: ${paymentMethod} ${paymentMethod === 'UPI' ? `via ${selectedUpiApp}` : ''}] total amount of ₹${totalToPay} locked. 🎉`);
                setShowPaymentDrawer(false);
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-widest py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              Complete Order Transaction <ArrowRight size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}