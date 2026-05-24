/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, Link } from 'react-router-dom';
import { CustomerModule } from './modules/customer/CustomerModule';
import { DarkStoreModule } from './modules/dark-store/DarkStoreModule';
import { DeliveryModule } from './modules/delivery/DeliveryModule';
import { SuperAdminModule } from './modules/super-admin/SuperAdminModule';
import { motion } from 'motion/react';
import { Store, ShoppingBag, Truck, LayoutDashboard } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Routes>
        <Route path="/*" element={<CustomerModule />} />
        <Route path="/dark-store/*" element={<DarkStoreModule />} />
        <Route path="/delivery/*" element={<DeliveryModule />} />
        <Route path="/admin/*" element={<SuperAdminModule />} />
      </Routes>
      
      {/* Dev Navigation Helper */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-md text-white px-6 py-3 rounded-full flex gap-8 items-center border border-white/10 shadow-2xl z-50">
        <div className="flex flex-col items-center">
          <h1 className="text-sm font-black text-green-500 leading-none">QUICK STORE</h1>
          <span className="text-[8px] font-bold text-green-600 uppercase tracking-[0.2em] leading-none">Same Day</span>
        </div>
        <div className="h-4 w-[1px] bg-white/20 mx-2" />
        <div className="flex gap-8 items-center">
          <NavLink to="/" icon={<ShoppingBag size={18} />} label="Shop" />
          <NavLink to="/dark-store" icon={<Store size={18} />} label="Picker" />
          <NavLink to="/delivery" icon={<Truck size={18} />} label="Rider" />
          <NavLink to="/admin" icon={<LayoutDashboard size={18} />} label="Admin" />
        </div>
      </div>
    </div>
  );
}

function NavLink({ to, icon, label }: { to: string, icon: any, label: string }) {
  return (
    <Link to={to} className="flex flex-col items-center gap-1 group transition-all">
      <motion.div 
        whileHover={{ y: -2 }}
        className="text-neutral-400 group-hover:text-white transition-colors"
      >
        {icon}
      </motion.div>
      <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 group-hover:text-white transition-colors">
        {label}
      </span>
    </Link>
  );
}
