import { motion } from 'motion/react';
import { Truck, Navigation, CheckCircle2, MapPin, Phone, MessageSquare, Shield, Clock } from 'lucide-react';
import { Button } from '@/src/components/shared/Button';
import { Card } from '@/src/components/shared/Card';

export function RiderDashboard() {
  const currentTask = {
    id: 'ORD-9901',
    customer: 'John Doe',
    address: 'Penthouse B, 123 Luxury Avenue',
    distance: '1.2 km',
    estTime: '8 mins',
    status: 'In Transit'
  };

  return (
    <div className="p-6 max-w-screen-sm mx-auto">
      <header className="flex items-center justify-between mb-8 pt-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center p-1 border border-white/20">
             <img src="https://i.pravatar.cc/150?u=rider" className="w-full h-full rounded-full object-cover" alt="Profile" />
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tight">Rider 702</h2>
            <div className="flex items-center gap-1">
               <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
               <span className="text-[10px] uppercase font-black text-neutral-500 tracking-widest">Active Shift</span>
            </div>
          </div>
        </div>
        <Button variant="ghost" className="text-neutral-400 hover:text-white">
          <Shield size={20} />
        </Button>
      </header>

      {/* Real-time Map Simulation Placeholder */}
      <div className="relative w-full aspect-video bg-neutral-900 rounded-[32px] overflow-hidden border border-white/5 mb-8">
         <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
         <div className="absolute inset-x-0 inset-y-0 flex items-center justify-center">
            <motion.div 
               animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="w-32 h-32 bg-orange-500/20 rounded-full blur-2xl"
            />
            <div className="relative">
              <Navigation size={32} className="text-orange-500 fill-orange-500 rotate-45 shadow-[0_0_20px_rgba(249,115,22,0.4)]" />
            </div>
         </div>
         <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
            <span className="text-[10px] font-black uppercase tracking-widest text-neutral-300">Live GPS: 19.0760, 72.8777</span>
         </div>
      </div>

      {/* Task Card */}
      <Card className="bg-neutral-900 border-white/5 mb-6 text-white overflow-hidden p-0">
        <div className="bg-white/5 p-4 flex items-center justify-between">
           <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500">Current Order</span>
           <span className="font-mono text-sm">{currentTask.id}</span>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-2xl font-black tracking-tight mb-1">{currentTask.customer}</h3>
              <p className="text-neutral-400 flex items-center gap-2 text-sm">
                <MapPin size={14} className="text-orange-500" />
                {currentTask.address}
              </p>
            </div>
            <div className="text-right">
              <span className="block text-xl font-black text-orange-500">{currentTask.estTime}</span>
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">{currentTask.distance}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <Button variant="secondary" className="bg-white/10 text-white border-white/10 hover:bg-white/20 h-14 rounded-2xl flex items-center justify-center gap-2">
               <Phone size={18} /> Call
             </Button>
             <Button variant="secondary" className="bg-white/10 text-white border-white/10 hover:bg-white/20 h-14 rounded-2xl flex items-center justify-center gap-2">
               <MessageSquare size={18} /> Chat
             </Button>
          </div>
          
          <Button className="w-full mt-4 h-16 bg-orange-500 text-black font-black text-lg rounded-2xl hover:bg-orange-600 transition-all shadow-[0_10px_30px_rgba(249,115,22,0.3)]">
            Slide to Deliver
          </Button>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 h-32">
        <Card className="bg-neutral-900 border-white/5 p-4 flex flex-col justify-center">
           <Clock size={20} className="text-neutral-500 mb-2" />
           <span className="text-2xl font-black tracking-tight">$42.50</span>
           <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Earnings Today</span>
        </Card>
        <Card className="bg-neutral-900 border-white/5 p-4 flex flex-col justify-center">
           <CheckCircle2 size={20} className="text-neutral-500 mb-2" />
           <span className="text-2xl font-black tracking-tight">12</span>
           <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Completed</span>
        </Card>
      </div>
    </div>
  );
}
