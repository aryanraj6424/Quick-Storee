import { motion } from 'motion/react';
import { Package, Scan, CheckCircle2, AlertCircle, Clock, MapPin, ChevronRight, Barcode } from 'lucide-react';
import { Button } from '@/src/components/shared/Button';
import { Card } from '@/src/components/shared/Card';

export function PickerDashboard() {
  const activeOrders = [
    { id: 'PICK-101', items: 3, zone: 'Aisle B - Bin 04', time: '2m ago', customer: 'John D.' },
    { id: 'PICK-102', items: 5, zone: 'Aisle D - Bin 12', time: '5m ago', customer: 'Sarah K.' },
  ];

  return (
    <div className="p-8">
      <header className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-3xl font-black tracking-tighter uppercase italic">DarkStore-Ops <span className="text-neutral-400">/ Picker</span></h1>
          <p className="text-sm font-mono text-neutral-500">Node-ID: DS-MUM-NORTH-01</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-green-100 text-green-700 px-4 py-2 rounded-xl text-xs font-black tracking-widest uppercase flex items-center gap-2">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             Online
           </div>
           <Button variant="outline" className="rounded-xl border-neutral-200">
             Log Out
           </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Picking Tasks */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
            <Package size={20} className="text-orange-500" />
            Pick Queue (Active)
          </h2>
          {activeOrders.map((order) => (
            <Card key={order.id} className="border-l-4 border-l-black hover:bg-neutral-100 transition-colors cursor-pointer group">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-lg font-black tracking-tighter">{order.id}</span>
                    <span className="text-[10px] bg-neutral-100 px-2 py-1 rounded font-bold text-neutral-500">{order.items} Items</span>
                  </div>
                  <h3 className="text-xl font-black tracking-tight text-neutral-900 group-hover:text-orange-600 transition-colors">Route: {order.zone}</h3>
                  <p className="text-sm text-neutral-500 font-medium">Customer: {order.customer} • Assigned {order.time}</p>
                </div>
                <Button className="rounded-2xl h-14 w-14 p-0 flex items-center justify-center">
                  <Scan size={24} />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats & Tools */}
        <div className="space-y-6">
          <Card className="bg-black text-white h-fit">
            <h3 className="text-xs font-black uppercase tracking-widest text-neutral-500 mb-6 font-mono">Performance Matrix</h3>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="block text-3xl font-black tracking-tighter">48</span>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Picked Today</span>
              </div>
              <div>
                <span className="block text-3xl font-black tracking-tighter">1.8m</span>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Avg Pick Time</span>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10">
               <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                 <div className="bg-orange-500 w-[75%] h-full rounded-full" />
               </div>
               <p className="text-[10px] font-bold text-neutral-400 mt-2 uppercase tracking-widest">Daily Goal Reached (75%)</p>
            </div>
          </Card>

          <Card className="h-fit">
            <h3 className="font-bold flex items-center gap-2 mb-4">
              <AlertCircle size={18} className="text-red-500" />
              Stock Alerts
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-2xl border border-red-100">
                <span className="text-xs font-bold text-red-900">Premium Milk (Out of Stock)</span>
                <Button size="sm" variant="outline" className="h-8 border-red-200 text-red-900">Refill</Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-amber-50 rounded-2xl border border-amber-100">
                <span className="text-xs font-bold text-amber-900">Organic Eggs (Low Stock: 5)</span>
                <Button size="sm" variant="outline" className="h-8 border-amber-200 text-amber-900">Restock</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
