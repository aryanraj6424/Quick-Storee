import { Routes, Route } from 'react-router-dom';
import { RiderDashboard } from './pages/RiderDashboard';
import { RouteOptimization } from './pages/RouteOptimization';

export function DeliveryModule() {
  return (
    <div className="delivery-app bg-[#0a0a0a] min-h-screen text-white">
      <Routes>
        <Route index element={<RiderDashboard />} />
        <Route path="route" element={<RouteOptimization />} />
      </Routes>
    </div>
  );
}
