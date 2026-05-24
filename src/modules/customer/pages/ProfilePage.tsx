import { useState } from 'react';
import { 
  User, Package, MapPin, ChevronRight, LogOut, 
  HelpCircle, Pencil, Plus, Trash2, LayoutDashboard, ShoppingBag, Mail, Phone, ArrowLeft,
  Heart, FileText, MessageSquare
} from 'lucide-react';
import { Card } from '@/src/components/shared/Card';
import { Link } from 'react-router-dom';

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('Addresses'); // Current active workspace view segment tracker
  const [isMobileSubView, setIsMobileSubView] = useState(false); // Sub-menus dispatcher tracker view panel state
  
  // --- Dynamic Account Data Form Layer States ---
  const [profileData, setProfileData] = useState({
    name: 'Aryan Raj',
    email: 'aryanraj@gmail.com',
    gender: 'Male',
    dob: '2002-08-15',
    pincode: '110096'
  });
  const [isEditingAccount, setIsEditingAccount] = useState(false);

  // --- Dynamic Matrix Local Storage State Collections Layer for Addresses ---
  const [addresses, setAddresses] = useState([
    { id: 1, tag: 'Home', name: 'Aryan Raj', address: 'A-216, 3rd floor, Gali no 27 Block A new ashok nagar, Delhi', pin: '110096', phone: '6207724519', current: true },
    { id: 2, tag: 'Work', name: 'Aryan Raj', address: 'Tech Tower, Floor 4, Suite 12, Indiranagar, Bengaluru', pin: '560038', phone: '8674811429', current: false },
    { id: 3, tag: 'Other', name: 'Aryan Raj', address: 'F41, Gali no 8 near Hanuman Mandir, Block F, Delhi', pin: '110091', phone: '8674811429', current: false }
  ]);

  // Dynamic state hooks layers for inline forms workflow management matrix tool setups
  const [isAddingOrEditingAddress, setIsAddingOrEditingAddress] = useState(false);
  const [addressFormMode, setAddressFormMode] = useState<'add' | 'edit'>('add');
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [addressFormFields, setAddressFormFields] = useState({
    tag: 'Home',
    address: '',
    pin: '110096',
    phone: '8674811429'
  });

  // Action methods pipelines execution units block for standard dashboard interactions setup
  const handleDeleteAddress = (id: number) => {
    if (confirm('Kya aap is address ko delete karna chahte hain?')) {
      setAddresses(addresses.filter(addr => addr.id !== id));
    }
  };

  const handleSetDefaultAddress = (id: number) => {
    setAddresses(addresses.map(addr => ({ ...addr, current: addr.id === id })));
  };

  const handleOpenEditAddressForm = (id: number) => {
    const target = addresses.find(addr => addr.id === id);
    if (!target) return;
    setSelectedAddressId(id);
    setAddressFormFields({
      tag: target.tag,
      address: target.address,
      pin: target.pin,
      phone: target.phone
    });
    setAddressFormMode('edit');
    setIsAddingOrEditingAddress(true);
  };

  const handleOpenAddAddressForm = () => {
    setAddressFormFields({ tag: 'Other', address: '', pin: '110096', phone: '8674811429' });
    setAddressFormMode('add');
    setIsAddingOrEditingAddress(true);
  };

  const handleSaveAddressFormSubmit = () => {
    if (!addressFormFields.address.trim()) {
      alert('Address text empty nahi ho sakta.');
      return;
    }

    if (addressFormMode === 'edit' && selectedAddressId !== null) {
      setAddresses(addresses.map(addr => addr.id === selectedAddressId ? {
        ...addr,
        tag: addressFormFields.tag,
        address: addressFormFields.address,
        pin: addressFormFields.pin,
        phone: addressFormFields.phone
      } : addr));
    } else {
      setAddresses([
        ...addresses,
        {
          id: Date.now(),
          tag: addressFormFields.tag,
          name: profileData.name,
          address: addressFormFields.address,
          pin: addressFormFields.pin,
          phone: addressFormFields.phone,
          current: false
        }
      ]);
    }
    setIsAddingOrEditingAddress(false);
    setSelectedAddressId(null);
  };

  const handleTabSwitch = (tabName: string) => {
    setActiveTab(tabName);
    setIsMobileSubView(true);
    setIsAddingOrEditingAddress(false); // Reset address window view layer context toggles states
  };

  return (
    /* The fixed property sets fullscreen dominance, hiding background elements on mobile screen sizes viewports */
    <div className="fixed inset-0 bg-[#f4f4f4] overflow-y-auto z-50 font-sans selection:bg-green-100 antialiased">
      
      {/* ==================== 1. MOBILE ONLY VIEW (BIGBASKET STYLE) ==================== */}
      <div className="block md:hidden">
        {/* Top Navbar Header */}
        <div className="bg-[#689f38] text-white px-4 py-3.5 flex items-center justify-between sticky top-0 z-50 shadow-sm">
          <div className="flex items-center gap-3">
            {isMobileSubView ? (
              <button onClick={() => setIsMobileSubView(false)} className="text-white flex items-center gap-1">
                <ArrowLeft size={20} strokeWidth={2.5} />
              </button>
            ) : (
              <Link to="/" className="text-white">
                <ChevronRight className="rotate-180" size={22} strokeWidth={2.5} />
              </Link>
            )}
            <h1 className="text-base font-bold tracking-wide">
              {isMobileSubView ? `${activeTab} Details` : 'My Account'}
            </h1>
          </div>
          <button 
            onClick={() => handleTabSwitch('Addresses')}
            className="text-[11px] font-bold bg-white/20 px-3 py-1 rounded-full text-white"
          >
            {activeTab}
          </button>
        </div>

        {isMobileSubView ? (
          <div className="px-4 pt-4 pb-20 animate-fade-in">
            <button 
              onClick={() => setIsMobileSubView(false)}
              className="mb-4 text-xs font-bold text-[#689f38] flex items-center gap-1 bg-white px-3 py-2 rounded-xl border border-neutral-200 shadow-sm"
            >
              <ArrowLeft size={14} /> Back to Menu
            </button>
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm">
              {renderActiveTabContent(
                activeTab, profileData, setProfileData, isEditingAccount, setIsEditingAccount,
                addresses, handleOpenEditAddressForm, handleDeleteAddress, handleSetDefaultAddress, handleOpenAddAddressForm,
                isAddingOrEditingAddress, setIsAddingOrEditingAddress, addressFormFields, setAddressFormFields, handleSaveAddressFormSubmit
              )}
            </div>
          </div>
        ) : (
          <>
            {/* User Profile Banner segment */}
            <div className="bg-gradient-to-r from-[#ed6a6a] to-[#e54b4b] px-5 pt-6 pb-8 text-white relative">
              <div className="flex items-center justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center overflow-hidden border-2 border-white/20">
                    <User size={36} className="text-neutral-300 mt-2" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold leading-tight">{profileData.name}</h2>
                    <p className="text-white/90 text-xs font-semibold mt-0.5">8674811429</p>
                  </div>
                </div>
                <button onClick={() => handleTabSwitch('Accounts')} className="text-white/80 hover:text-white p-1">
                  <Pencil size={16} />
                </button>
              </div>

              <div className="bg-white rounded-lg p-3 text-neutral-800 flex items-center justify-between shadow-sm mt-5 mx-0.5">
                <div className="flex items-start gap-2.5 max-w-[75%]">
                  <MapPin size={16} className="text-[#e54b4b] shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-neutral-700">Block A (Default)</p>
                    <p className="text-[11px] text-neutral-500 font-medium truncate mt-0.5">Delhi - {profileData.pincode}</p>
                  </div>
                </div>
                <button onClick={() => handleTabSwitch('Addresses')} className="text-[#e54b4b] text-[10px] font-bold border border-[#e54b4b]/30 px-2.5 py-1 rounded hover:bg-red-50 transition-colors">
                  Change
                </button>
              </div>
            </div>

            {/* Menu List Rows Container code layout wrapper segment elements nodes */}
            <div className="bg-white mt-2 border-y border-neutral-100 divide-y divide-neutral-100">
              <MobileMenuRow icon={<LayoutDashboard size={18} />} label="My Accounts" active={activeTab === 'Accounts'} onClick={() => handleTabSwitch('Accounts')} />
              <MobileMenuRow icon={<Package size={18} />} label="My Orders" active={activeTab === 'Orders'} onClick={() => handleTabSwitch('Orders')} />
              <MobileMenuRow icon={<MapPin size={18} />} label="My Delivery Addresses" active={activeTab === 'Addresses'} onClick={() => handleTabSwitch('Addresses')} />
              <MobileMenuRow icon={<Heart size={18} />} label="Favorites & Wishlist" active={activeTab === 'Favorites'} onClick={() => handleTabSwitch('Favorites')} />
              <MobileMenuRow icon={<HelpCircle size={18} />} label="Help & Support" active={activeTab === 'Support'} onClick={() => handleTabSwitch('Support')} />
              <MobileMenuRow icon={<LogOut size={18} />} label="Logout" isLogout onClick={() => alert('Logged out successfully')} />
            </div>
          </>
        )}
      </div>

      {/* ==================== 2. DESKTOP VIEW LAYOUT (BIGBASKET DASHBOARD) ==================== */}
      <div className="hidden md:block max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-xs text-neutral-600 mb-6 font-medium">
          <Link to="/" className="hover:text-black flex items-center gap-1">
            <ShoppingBag size={12} className="inline" /> Home
          </Link>
          <span>/</span>
          <span className="hover:text-black cursor-pointer">My Account</span>
          <span>/</span>
          <span className="text-neutral-900 font-bold">{activeTab}</span>
        </div>

        <div className="flex items-start gap-8">
          {/* Managed Side Left Navigation Sidebar Panel */}
          <div className="w-64 bg-white rounded-lg shadow-sm border border-neutral-100 py-4 shrink-0 sticky top-20">
            <SidebarTab icon={<LayoutDashboard size={18} />} label="My Accounts" active={activeTab === 'Accounts'} onClick={() => { setActiveTab('Accounts'); setIsAddingOrEditingAddress(false); }} />
            <SidebarTab icon={<Package size={18} />} label="My Orders" active={activeTab === 'Orders'} onClick={() => { setActiveTab('Orders'); setIsAddingOrEditingAddress(false); }} />
            <SidebarTab icon={<MapPin size={18} />} label="Addresses" active={activeTab === 'Addresses'} onClick={() => { setActiveTab('Addresses'); setIsAddingOrEditingAddress(false); }} />
            <SidebarTab icon={<Heart size={18} />} label="Favorites" active={activeTab === 'Favorites'} onClick={() => { setActiveTab('Favorites'); setIsAddingOrEditingAddress(false); }} />
            <SidebarTab icon={<HelpCircle size={18} />} label="Help & Support" active={activeTab === 'Support'} onClick={() => { setActiveTab('Support'); setIsAddingOrEditingAddress(false); }} />
          </div>

          {/* Right Workspace Context Container */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl p-8 border border-neutral-200/60 shadow-sm min-h-[520px]">
              <h2 className="text-2xl font-bold text-neutral-800 mb-6 border-b border-neutral-100 pb-4">{activeTab}</h2>
              {renderActiveTabContent(
                activeTab, profileData, setProfileData, isEditingAccount, setIsEditingAccount,
                addresses, handleOpenEditAddressForm, handleDeleteAddress, handleSetDefaultAddress, handleOpenAddAddressForm,
                isAddingOrEditingAddress, setIsAddingOrEditingAddress, addressFormFields, setAddressFormFields, handleSaveAddressFormSubmit
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

/* ==================== CORE ACTIVE VIEW RENDER STRUCT SWITCHER DISPATCHER ==================== */
function renderActiveTabContent(
  activeTab: string, profileData: any, setProfileData: any, isEditingAccount: boolean, setIsEditingAccount: any,
  addresses: any[], handleOpenEditAddressForm: any, handleDeleteAddress: any, handleSetDefaultAddress: any, handleOpenAddAddressForm: any,
  isAddingOrEditingAddress: boolean, setIsAddingOrEditingAddress: any, addressFormFields: any, setAddressFormFields: any, handleSaveAddressFormSubmit: any
) {
  switch (activeTab) {
    case 'Accounts':
      return (
        <div className="space-y-6 animate-fade-in text-neutral-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 border border-neutral-200 rounded-xl bg-neutral-50/60">
              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block">Full Name</span>
              {isEditingAccount ? (
                <input 
                  type="text" 
                  value={profileData.name} 
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })} 
                  className="w-full bg-white border border-neutral-300 rounded px-2 py-1 text-sm mt-1 outline-none font-bold focus:border-green-600" 
                />
              ) : (
                <span className="text-sm font-black text-neutral-800 mt-1 block">{profileData.name}</span>
              )}
            </div>
            
            <div className="p-4 border border-neutral-200 rounded-xl bg-neutral-50/60">
              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block">Email ID</span>
              {isEditingAccount ? (
                <input 
                  type="email" 
                  value={profileData.email} 
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })} 
                  className="w-full bg-white border border-neutral-300 rounded px-2 py-1 text-sm mt-1 outline-none font-bold focus:border-green-600" 
                />
              ) : (
                <span className="text-sm font-black text-neutral-800 mt-1 block">{profileData.email}</span>
              )}
            </div>

            <div className="p-4 border border-neutral-200 rounded-xl bg-neutral-50/60">
              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block">Gender</span>
              {isEditingAccount ? (
                <select 
                  value={profileData.gender} 
                  onChange={(e) => setProfileData({ ...profileData, gender: e.target.value })}
                  className="w-full bg-white border border-neutral-300 rounded px-2 py-1 text-sm mt-1 outline-none font-bold focus:border-green-600"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                <span className="text-sm font-black text-neutral-800 mt-1 block">{profileData.gender}</span>
              )}
            </div>

            <div className="p-4 border border-neutral-200 rounded-xl bg-neutral-50/60">
              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block">Date of Birth</span>
              {isEditingAccount ? (
                <input 
                  type="date" 
                  value={profileData.dob} 
                  onChange={(e) => setProfileData({ ...profileData, dob: e.target.value })} 
                  className="w-full bg-white border border-neutral-300 rounded px-2 py-1 text-sm mt-1 outline-none font-bold focus:border-green-600" 
                />
              ) : (
                <span className="text-sm font-black text-neutral-800 mt-1 block">{profileData.dob}</span>
              )}
            </div>

            <div className="p-4 border border-neutral-200 rounded-xl bg-neutral-50/60 sm:col-span-2">
              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider block">Default Pincode Code</span>
              {isEditingAccount ? (
                <input 
                  type="text" 
                  value={profileData.pincode} 
                  onChange={(e) => setProfileData({ ...profileData, pincode: e.target.value })} 
                  className="w-full bg-white border border-neutral-300 rounded px-2 py-1 text-sm mt-1 outline-none font-bold focus:border-green-600" 
                />
              ) : (
                <span className="text-sm font-black text-green-600 mt-1 block">{profileData.pincode}</span>
              )}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button 
              onClick={() => setIsEditingAccount(!isEditingAccount)} 
              className="bg-green-600 hover:bg-green-700 text-white text-xs font-black uppercase tracking-widest px-6 py-3 rounded-xl transition-colors shadow-sm"
            >
              {isEditingAccount ? 'Save Profile Changes' : 'Edit Profile Fields'}
            </button>
          </div>
        </div>
      );

    case 'Addresses':
      return (
        <div className="space-y-6">
          {/* Render real inline editing/addition block layout directly if trigger conditions match */}
          {isAddingOrEditingAddress ? (
            <div className="border border-neutral-200 rounded-xl p-5 bg-neutral-50/60 space-y-4 animate-fade-in text-left">
              <h3 className="text-sm font-black text-neutral-800 uppercase tracking-wider">
                {addressFormFields.address ? 'Edit Delivery Location Address' : 'Add New Route Coordinates'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest block mb-1">Location Tag Type</label>
                  <select 
                    value={addressFormFields.tag} 
                    onChange={(e) => setAddressFormFields({ ...addressFormFields, tag: e.target.value })}
                    className="w-full bg-white border border-neutral-300 rounded-xl p-2.5 text-xs font-bold outline-none"
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest block mb-1">Local Pincode</label>
                  <input 
                    type="text" 
                    value={addressFormFields.pin} 
                    onChange={(e) => setAddressFormFields({ ...addressFormFields, pin: e.target.value })}
                    className="w-full bg-white border border-neutral-300 rounded-xl p-2.5 text-xs font-bold outline-none" 
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest block mb-1">Complete Street / Area Address</label>
                  <textarea 
                    rows={2}
                    value={addressFormFields.address} 
                    onChange={(e) => setAddressFormFields({ ...addressFormFields, address: e.target.value })}
                    placeholder="Enter complete building name, apartment block details parameters..."
                    className="w-full bg-white border border-neutral-300 rounded-xl p-2.5 text-xs font-bold outline-none resize-none" 
                  />
                </div>
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button onClick={() => setIsAddingOrEditingAddress(false)} className="px-4 py-2 border border-neutral-300 rounded-xl text-xs font-bold text-neutral-600 bg-white hover:bg-neutral-50">Cancel</button>
                <button onClick={handleSaveAddressFormSubmit} className="px-4 py-2 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700">Save Address Map</button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
              <div 
                onClick={handleOpenAddAddressForm}
                className="border-2 border-dashed border-red-500 rounded-lg p-6 flex flex-col items-center justify-center min-h-[200px] bg-white cursor-pointer hover:bg-red-50/20 transition-all group"
              >
                <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center text-red-500 mb-3 group-hover:scale-110 transition-transform">
                  <Plus size={20} />
                </div>
                <span className="text-xs font-bold text-red-500 tracking-wide">+ Add New Address</span>
              </div>

              {addresses.map((item) => (
                <div key={item.id} className={`rounded-lg p-5 shadow-sm flex flex-col justify-between min-h-[200px] border ${item.current ? 'bg-[#23242a] text-white border-neutral-800' : 'bg-white text-neutral-800 border-neutral-200'}`}>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold tracking-wide">{item.tag} Address</span>
                      {item.current && <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-white text-[9px] font-black">✓</div>}
                    </div>
                    <div className={`space-y-0.5 text-xs font-medium leading-relaxed ${item.current ? 'text-neutral-300' : 'text-neutral-600'}`}>
                      <p className={`font-bold text-sm ${item.current ? 'text-white' : 'text-neutral-900'}`}>{item.name}</p>
                      <p className="line-clamp-2">{item.address}</p>
                      <p>Pincode: {item.pin}</p>
                      <p className="mt-1 font-semibold opacity-80">Ph: {item.phone}</p>
                    </div>
                  </div>
                  <div className={`flex items-center justify-between border-t pt-2 mt-2 ${item.current ? 'border-neutral-800' : 'border-neutral-100'}`}>
                    {!item.current ? (
                      <button 
                        onClick={() => handleSetDefaultAddress(item.id)}
                        className="text-[9px] font-black uppercase tracking-wider border border-neutral-200 text-neutral-500 hover:bg-neutral-50 px-2 py-1 rounded"
                      >
                        Set Default
                      </button>
                    ) : <span />}
                    <div className="flex gap-1">
                      <button onClick={() => handleDeleteAddress(item.id)} className="p-1.5 rounded hover:bg-neutral-100 transition-colors opacity-70 hover:opacity-100"><Trash2 size={14} /></button>
                      <button onClick={() => handleOpenEditAddressForm(item.id)} className="p-1.5 rounded hover:bg-neutral-100 transition-colors opacity-70 hover:opacity-100"><Pencil size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case 'Orders':
      return (
        <div className="space-y-4 animate-fade-in text-neutral-800">
          <div className="flex gap-4 text-xs font-bold border-b border-neutral-100 pb-3 text-neutral-500 overflow-x-auto no-scrollbar">
            <span className="text-green-600 border-b-2 border-green-600 pb-3 px-1 whitespace-nowrap cursor-pointer">Total Orders (3)</span>
          </div>

          {[
            { id: 'QS-98721', status: 'Delivered', date: '14 May 2026', color: 'bg-green-100 text-green-700' },
            { id: 'QS-98722', status: 'Pending', date: 'Expected Tomorrow', color: 'bg-amber-100 text-amber-700' },
            { id: 'QS-98723', status: 'Cancelled', date: '10 May 2026', color: 'bg-red-100 text-red-700' }
          ].map((item) => (
            <div key={item.id} className="border border-neutral-200 rounded-2xl p-5 bg-white space-y-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-neutral-900">Order #{item.id}</span>
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${item.color}`}>{item.status}</span>
                </div>
                <span className="text-xs font-medium text-neutral-400">{item.date}</span>
              </div>
              <div className="space-y-2 text-xs font-semibold text-neutral-700">
                <div className="flex justify-between"><span>Amul Taaza Toned Milk × 2</span><span>₹126.00</span></div>
                <div className="flex justify-between"><span>Aashirvaad Whole Wheat Atta 5kg × 1</span><span>₹249.00</span></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-dashed border-neutral-200 bg-neutral-50/50 p-3 rounded-xl text-[11px]">
                <div className="text-left">
                  <p className="font-bold text-neutral-400 uppercase tracking-wide mb-1">Delivery Address</p>
                  <p className="font-extrabold text-neutral-800">Aryan Raj</p>
                  <p className="text-neutral-500 font-medium line-clamp-2">A-216, 3rd floor, Gali no 27 Block A new ashok nagar, Delhi - 110096</p>
                </div>
                <div className="space-y-1 text-right flex flex-col justify-end">
                  <div className="flex justify-between text-neutral-500 font-medium"><span>Subtotal:</span><span>₹375.00</span></div>
                  <div className="flex justify-between text-neutral-900 font-black text-sm pt-1 border-t border-neutral-200 mt-1"><span>Total Bill:</span><span>₹375.00</span></div>
                </div>
              </div>
              <button className="w-full flex items-center justify-center gap-1.5 border border-neutral-200 hover:bg-neutral-50 transition-colors py-2 rounded-xl text-xs font-bold text-neutral-600">
                <FileText size={14} /> Download Invoice PDF
              </button>
            </div>
          ))}
        </div>
      );

    case 'Favorites':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 animate-fade-in text-neutral-800">
          {[
            { name: 'Fresh Cavendish Banana', price: '49', unit: '1 kg', image: 'https://images.unsplash.com/photo-1571771894821-ad9961135b4e?auto=format&fit=crop&q=80&w=2000' },
            { name: 'Amul Taaza Toned Milk', price: '63', unit: '1 L', image: 'https://images.unsplash.com/photo-1550583724-1255818c053b?auto=format&fit=crop&q=80&w=2000' }
          ].map((prod, index) => (
            <div key={index} className="border border-neutral-200 rounded-2xl p-3 bg-white hover:shadow-md transition-shadow relative flex flex-col justify-between">
              <button className="absolute top-2 right-2 text-red-500 bg-red-50 p-1 rounded-full"><Heart size={14} fill="currentColor" /></button>
              <div className="aspect-square bg-neutral-50 rounded-xl overflow-hidden p-2 flex items-center justify-center mb-2">
                <img src={prod.image} className="object-contain w-full h-full" alt="" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-800 line-clamp-2 leading-tight min-h-[2rem]">{prod.name}</h4>
                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider mt-0.5">{prod.unit}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-sm font-black">₹{prod.price}</span>
                  <button className="bg-green-50 text-green-600 border border-green-100 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider hover:bg-green-600 hover:text-white transition-all">Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      );

    case 'Support':
      return (
        <div className="space-y-6 animate-fade-in text-neutral-800">
          <div className="bg-green-50/60 border border-green-100 rounded-xl p-5 text-left">
            <h4 className="text-sm font-bold text-green-800 flex items-center gap-2">
              <ShieldCheck size={18} /> 24/7 Support Desk
            </h4>
            <p className="text-xs text-green-700/90 mt-1 leading-relaxed">
              Agar aapko apne order, payment, refund ya delivery se judi koi bhi samasya hai, toh aap niche diye gaye channels par contact kar sakte hain.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a href="tel:8674811429" className="p-4 border border-neutral-200 rounded-xl bg-white hover:border-green-500 hover:shadow-md transition-all group flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors shrink-0"><Phone size={16} /></div>
              <div className="text-left truncate">
                <span className="text-[10px] text-neutral-400 font-bold block uppercase">Call Us</span>
                <span className="text-xs font-black text-neutral-900 block group-hover:text-green-600 truncate">8674811429</span>
              </div>
            </a>

            <a href="mailto:quickcart@gmail.com" className="p-4 border border-neutral-200 rounded-xl bg-white hover:border-green-500 hover:shadow-md transition-all group flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0"><Mail size={16} /></div>
              <div className="text-left truncate">
                <span className="text-[10px] text-neutral-400 font-bold block uppercase">Email Us</span>
                <span className="text-xs font-black text-neutral-900 block group-hover:text-green-600 truncate">quickcart@gmail.com</span>
              </div>
            </a>

            <a href="https://wa.me/918674811429" target="_blank" rel="noreferrer" className="p-4 border border-neutral-200 rounded-xl bg-white hover:border-green-500 hover:shadow-md transition-all group flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0"><MessageSquare size={16} /></div>
              <div className="text-left truncate">
                <span className="text-[10px] text-neutral-400 font-bold block uppercase">WhatsApp</span>
                <span className="text-xs font-black text-neutral-900 block group-hover:text-green-600 truncate">8674811429</span>
              </div>
            </a>
          </div>
        </div>
      );

    default:
      return null;
  }
}

/* Base Subcomponents UI utilities templates hooks links elements */
function SidebarTab({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-6 py-3 text-sm font-bold transition-all relative border-l-4 text-left ${
        active 
          ? 'bg-neutral-900 text-white border-neutral-900' 
          : 'text-neutral-600 border-transparent hover:bg-neutral-50 hover:text-black'
      }`}
    >
      <span className={active ? 'text-white' : 'text-neutral-400'}>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function MobileMenuRow({ icon, label, badge, isLogout, active, onClick }: { icon: React.ReactNode, label: string, badge?: React.ReactNode, isLogout?: boolean, active?: boolean, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center justify-between px-5 py-4 transition-colors cursor-pointer group ${
        active ? 'bg-neutral-100/80 border-l-4 border-neutral-900' : 'bg-white active:bg-neutral-50'
      }`}
    >
      <div className="flex items-center gap-3.5">
        <div className={`${isLogout ? 'text-red-400' : active ? 'text-green-600' : 'text-neutral-400 group-hover:text-green-600'} transition-colors`}>
          {icon}
        </div>
        <span className={`text-[14px] ${isLogout ? 'text-red-500 font-bold' : active ? 'text-black font-bold' : 'text-neutral-700 font-medium'}`}>
          {label}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        {badge && badge}
        {!isLogout && <ChevronRight size={16} className={active ? 'text-black' : 'text-neutral-300'} />}
      </div>
    </div>
  );
}