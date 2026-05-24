import { Routes, Route } from 'react-router-dom';
import { AdminOverview } from './pages/AdminOverview';
import { StoreManagement } from './pages/StoreManagement';

export function SuperAdminModule() {
  return (
    <div className="super-admin-app bg-white min-h-screen">
      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="stores" element={<StoreManagement />} />
      </Routes>
    </div>
  );
}
