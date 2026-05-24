import { motion } from 'motion/react';
import { LayoutDashboard, Users, Store, Truck, DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight, MoreHorizontal, Settings } from 'lucide-react';
import { Button } from '@/src/components/shared/Button';
import { Card } from '@/src/components/shared/Card';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export function AdminOverview() {
  const data = [
    { time: '09:00', orders: 120, revenue: 5400 },
    { time: '10:00', orders: 450, revenue: 12800 },
    { time: '11:00', orders: 820, revenue: 24500 },
    { time: '12:00', orders: 1200, revenue: 42000 },
    { time: '13:00', orders: 1100, revenue: 38000 },
    { time: '14:00', orders: 950, revenue: 31000 },
  ];

  const stats = [
    { label: 'Total Revenue', value: '$1.2M', trend: '+12.5%', isUp: true, icon: <DollarSign size={20} /> },
    { label: 'Active Orders', value: '452', trend: '+5.2%', isUp: true, icon: <Truck size={20} /> },
    { label: 'Active Riders', value: '182', trend: '-2.1%', isUp: false, icon: <Users size={20} /> },
    { label: 'Closed Stores', value: '0', trend: 'STABLE', isUp: true, icon: <Store size={20} /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-neutral-100 flex flex-col p-6 shrink-0">
        <h1 className="text-xl font-black italic tracking-tighter mb-12">QS<span className="text-neutral-400">ADMIN</span></h1>
        
        <nav className="flex-1 space-y-2">
          <SidebarLink icon={<LayoutDashboard size={20} />} label="Overview" active />
          <SidebarLink icon={<Store size={20} />} label="Dark Stores" />
          <SidebarLink icon={<Truck size={20} />} label="Logistics" />
          <SidebarLink icon={<Users size={20} />} label="Users" />
          <SidebarLink icon={<DollarSign size={20} />} label="Finance" />
        </nav>

        <SidebarLink icon={<Settings size={20} />} label="System Settings" />
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-neutral-50/50 p-8">
        <header className="flex items-center justify-between mb-12">
           <div>
             <h2 className="text-3xl font-black tracking-tighter">System Overview</h2>
             <p className="text-sm font-medium text-neutral-500">Real-time infrastructure health & growth</p>
           </div>
           <div className="flex gap-3">
             <Button variant="outline" className="rounded-xl">Export Report</Button>
             <Button variant="primary" className="rounded-xl">Emergency Broadcast</Button>
           </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="group hover:border-black/10 transition-colors">
              <div className="flex justify-between items-start mb-4">
                 <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-600 group-hover:bg-black group-hover:text-white transition-colors">
                   {stat.icon}
                 </div>
                 <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${stat.isUp ? 'text-green-600' : 'text-red-500'}`}>
                    {stat.isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {stat.trend}
                 </div>
              </div>
              <h3 className="text-neutral-500 text-xs font-bold uppercase tracking-widest">{stat.label}</h3>
              <p className="text-3xl font-black tracking-tighter mt-1">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Chart Section */}
        <Card className="mb-8 p-0 overflow-hidden">
          <div className="p-6 border-b border-neutral-50 flex items-center justify-between">
            <h3 className="font-bold flex items-center gap-2">
              <TrendingUp size={18} className="text-orange-500" />
              Order Velocity (Hourly)
            </h3>
            <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
              <MoreHorizontal size={20} />
            </Button>
          </div>
          <div className="h-[300px] w-full p-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#000" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#000" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} dx={-10} />
                <Tooltip 
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                   itemStyle={{ color: '#000', fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                />
                <Area type="monotone" dataKey="orders" stroke="#000" strokeWidth={3} fillOpacity={1} fill="url(#colorOrders)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Active Nodes Table */}
        <Card className="p-0 overflow-hidden">
           <div className="p-6 border-b border-neutral-50">
             <h3 className="font-bold">Active Delivery Nodes</h3>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="bg-neutral-50/50 text-[10px] font-black uppercase tracking-widest text-neutral-400 border-b border-neutral-50">
                    <th className="px-6 py-4">Node ID</th>
                    <th className="px-6 py-4">Region</th>
                    <th className="px-6 py-4">Utilization</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-neutral-50">
                 {[1,2,3].map((i) => (
                   <tr key={i} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="px-6 py-4 font-mono font-bold text-sm">DS-BOM-00{i}</td>
                      <td className="px-6 py-4 text-sm font-medium">Bandra, Mumbai</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-24 bg-neutral-100 h-1.5 rounded-full overflow-hidden">
                             <div className={`h-full bg-black ${i === 2 ? 'w-[40%]' : 'w-[85%]'}`} />
                           </div>
                           <span className="text-[10px] font-bold">{i === 2 ? '40%' : '85%'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                         <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                           <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                           Optimal
                         </span>
                      </td>
                      <td className="px-6 py-4">
                        <Button variant="ghost" size="sm" className="font-bold text-[10px] uppercase tracking-widest text-neutral-400">Manage</Button>
                      </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </Card>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl cursor-pointer transition-all ${active ? 'bg-black text-white' : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 font-medium'}`}>
      {icon}
      <span className="text-sm font-bold">{label}</span>
    </div>
  );
}
