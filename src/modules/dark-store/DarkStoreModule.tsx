import { Routes, Route } from 'react-router-dom';
import { PickerDashboard } from './pages/PickerDashboard';
import { InventoryPage } from './pages/InventoryPage';

export function DarkStoreModule() {
  return (
    <div className="dark-store-app bg-neutral-50 min-h-screen">
      <Routes>
        <Route index element={<PickerDashboard />} />
        <Route path="inventory" element={<InventoryPage />} />
      </Routes>
    </div>
  );
}
