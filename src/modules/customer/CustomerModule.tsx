import { useState } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import { Navbar } from './pages/Navbar'; // 👈 Apne Navbar ka bilkul sahi path yahan check kar lein
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { CategoryPage } from './pages/CategoryPage';
import { OrderHistoryPage } from './pages/OrderHistoryPage';
import { CartPage } from './pages/CartPage';

// 1. Ek chota sa Wrapper Layout jo sirf Customer pages ke liye Navbar handle karega
function CustomerLayout({ activeCategory, setActiveCategory }: { 
  activeCategory: string; 
  setActiveCategory: (cat: string) => void; 
}) {
  return (
    <div className="min-h-screen bg-white">
      {/* Customer Specific Navbar */}
      <Navbar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      
      {/* 👇 YAHAN FIX KARNA HAI: context ke andar setActiveCategory add karein */}
      <Outlet context={{ activeCategory, setActiveCategory }} />
    </div>
  );
}

export function CustomerModule() {
  // Category state ko yahan rkha hai taaki Navbar aur HomePage dono aaps me sync rhein
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="customer-app">
      <Routes>
        {/* Humne saare routes ko CustomerLayout se wrap kar diya hai */}
        <Route element={<CustomerLayout activeCategory={activeCategory} setActiveCategory={setActiveCategory} />}>
          <Route index element={<HomePage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="category/:categoryName" element={<CategoryPage />} />
          <Route path="orders" element={<OrderHistoryPage />} />
          <Route path="cart" element={<CartPage />} />
        </Route>
      </Routes>
    </div>
  );
}