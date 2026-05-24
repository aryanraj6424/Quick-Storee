import { motion } from 'motion/react';
import { Package, ChevronRight, CheckCircle2, Clock, RotateCcw, FileText } from 'lucide-react';
import { Button } from '@/src/components/shared/Button';
import { Card } from '@/src/components/shared/Card';

export function OrderHistoryPage() {
  const orders = [
    { 
      id: '#QS-91001', 
      status: 'On the way', 
      date: 'Today, 7:45 PM', 
      items: 'Amul Milk, Aashirvaad Atta, Tata Salt', 
      total: '₹432.00',
      isActive: true
    },
    { 
      id: '#QS-90210', 
      status: 'Delivered', 
      date: 'Yesterday, 2:30 PM', 
      items: 'Coca-Cola, Lay\'s Classic Chips, Oreo', 
      total: '₹185.50',
      isDelivered: true
    },
    { 
      id: '#QS-88124', 
      status: 'Cancelled', 
      date: '15 May, 11:00 AM', 
      items: 'Maggi Noodles, Nescafe Coffee', 
      total: '₹240.00',
      isCancelled: true
    },
  ];

  return (
    
    <div className="max-w-screen-md mx-auto px-6 py-12">
      <h1 className="text-4xl font-black tracking-tighter mb-12">Orders</h1>

      <div className="space-y-6 mb-24">
        {orders.map((order) => (
          <Card key={order.id} className="hover:border-black/5 transition-all">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${order.isDelivered ? 'bg-green-100 text-green-700' : order.isCancelled ? 'bg-red-50 text-red-500' : 'bg-orange-100 text-orange-700'}`}>
                  {order.status}
                </div>
                <span className="text-xs font-bold text-neutral-400">{order.date}</span>
              </div>
              <span className="font-black tracking-tighter">{order.id}</span>
            </div>

            <div className="flex gap-4 items-center mb-6">
              <div className="w-14 h-14 bg-neutral-100 rounded-2xl flex items-center justify-center text-neutral-400">
                <Package size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-neutral-900 leading-tight">{order.items}</h3>
                <p className="text-sm font-bold text-neutral-400 mt-1">{order.total}</p>
              </div>
              <ChevronRight size={20} className="text-neutral-300" />
            </div>

            <div className="flex gap-3 pt-6 border-t border-dotted border-neutral-100">
              <Button variant="secondary" size="sm" className="flex-1 rounded-xl text-[10px] font-black uppercase tracking-widest py-3 flex items-center justify-center gap-2">
                <RotateCcw size={14} /> Reorder
              </Button>
              <Button variant="outline" size="sm" className="flex-1 rounded-xl text-[10px] font-black uppercase tracking-widest py-3 flex items-center justify-center gap-2 border-neutral-200">
                <FileText size={14} /> Invoice
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
