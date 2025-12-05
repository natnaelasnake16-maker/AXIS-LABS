
import React, { useState, useEffect, useRef } from 'react';
import { ViewState } from '../types';
import { 
  LayoutDashboard, Users, BookOpen, Activity, 
  Settings, DollarSign, TrendingUp, Bell, Search, 
  X, Server, Edit, Trash2,
  MessageSquare, Plus, Menu, Globe, Zap, Cpu, Layers, Terminal, AlertCircle, 
  ChevronRight, Download, ChevronLeft, Save, Upload, PieChart, BarChart, Smartphone, Wifi, Shield
} from 'lucide-react';

interface AdminDashboardProps {
  setView: (view: ViewState) => void;
}

// --- Data Types ---
type UserData = { id: number; name: string; role: string; status: 'Active' | 'Pending' | 'Inactive'; email: string; joined: string; spend: string };
type ServiceData = { id: string; name: string; category: string; status: 'Active' | 'Maintenance'; projects: number; revenue: string; icon: React.ReactNode };
type CourseData = { id: string; title: string; students: number; status: 'Live' | 'Draft' | 'Archived'; rating: number; modules: number };
type LogEntry = { id: number; timestamp: string; level: 'INFO' | 'WARN' | 'ERROR'; message: string; source: string };
type ActivityItem = { id: number; text: string; time: string; type: 'sale' | 'alert' | 'user' };

const AdminDashboard: React.FC<AdminDashboardProps> = ({ setView }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'services' | 'content' | 'system' | 'settings'>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [serverLoad, setServerLoad] = useState(42);
  const [searchQuery, setSearchQuery] = useState('');
  
  // --- Modal States ---
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);

  // --- Form States ---
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Student', status: 'Active' });
  const [newService, setNewService] = useState({ name: '', category: 'AI', status: 'Active', price: '' });
  const [newCourse, setNewCourse] = useState({ title: '', modules: 6, status: 'Draft', difficulty: 'Beginner' });

  // --- Data State ---
  const [users, setUsers] = useState<UserData[]>([
    { id: 1, name: 'Alex Chen', role: 'Developer', status: 'Active', email: 'alex@dev.co', joined: '2h ago', spend: '$1,200' },
    { id: 2, name: 'Sarah Miller', role: 'Founder', status: 'Active', email: 'sarah@start.up', joined: '5h ago', spend: '$4,500' },
    { id: 3, name: 'Mike Ross', role: 'Student', status: 'Pending', email: 'mike@edu.org', joined: '1d ago', spend: '$0' },
    { id: 4, name: 'Jessica Lee', role: 'CEO', status: 'Inactive', email: 'jess@corp.net', joined: '3d ago', spend: '$12,000' },
    { id: 5, name: 'David Kim', role: 'Developer', status: 'Active', email: 'dave@code.io', joined: '4d ago', spend: '$350' },
    { id: 6, name: 'Emma Wilson', role: 'Founder', status: 'Active', email: 'emma@studio.design', joined: '1w ago', spend: '$2,100' },
  ]);

  const [services, setServices] = useState<ServiceData[]>([
    { id: 's1', name: 'Startup Builder Kit', category: 'Growth', status: 'Active', projects: 142, revenue: '$420k', icon: <Zap size={20} className="text-[#8A2BE2]" /> },
    { id: 's2', name: 'Enterprise ERP', category: 'Dev', status: 'Active', projects: 34, revenue: '$850k', icon: <Server size={20} className="text-[#0A1B3F]" /> },
    { id: 's3', name: 'AI Neural Agents', category: 'AI', status: 'Active', projects: 89, revenue: '$310k', icon: <Cpu size={20} className="text-[#00E0FF]" /> },
    { id: 's4', name: 'Workflow Automation', category: 'Auto', status: 'Maintenance', projects: 210, revenue: '$180k', icon: <Layers size={20} className="text-[#D5FF2F]" /> },
  ]);

  const [courses, setCourses] = useState<CourseData[]>([
    { id: 'c1', title: 'AI Agents: Foundations', students: 1240, status: 'Live', rating: 4.8, modules: 6 },
    { id: 'c2', title: 'Workflow Automation', students: 850, status: 'Live', rating: 4.9, modules: 8 },
    { id: 'c3', title: 'Advanced RAG Systems', students: 420, status: 'Draft', rating: 0, modules: 10 },
  ]);

  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, timestamp: '10:42:05', level: 'INFO', message: 'User login successful: alex@dev.co', source: 'AuthService' },
    { id: 2, timestamp: '10:42:12', level: 'INFO', message: 'Dashboard data fetched', source: 'APIGateway' },
  ]);

  const [recentActivity, setRecentActivity] = useState<ActivityItem[]>([
    { id: 1, text: 'New Enterprise subscription purchased ($2,400)', time: '2 mins ago', type: 'sale' },
    { id: 2, text: 'Server usage spiked to 85%', time: '15 mins ago', type: 'alert' },
    { id: 3, text: 'Sarah Miller completed "AI Foundations"', time: '1 hour ago', type: 'user' },
    { id: 4, text: 'New user registration: dave@code.io', time: '2 hours ago', type: 'user' },
  ]);

  const logEndRef = useRef<HTMLDivElement>(null);

  // --- Effects ---
  useEffect(() => {
    const interval = setInterval(() => {
      setServerLoad(prev => Math.max(10, Math.min(95, prev + (Math.random() - 0.5) * 15)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (activeTab === 'system') {
        logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, activeTab]);

  // --- Actions ---
  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) return;
    const user: UserData = {
      id: Date.now(),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: newUser.status as any,
      joined: 'Just now',
      spend: '$0'
    };
    setUsers([user, ...users]);
    setIsUserModalOpen(false);
    setNewUser({ name: '', email: '', role: 'Student', status: 'Active' });
    // Add Log
    setLogs(prev => [...prev, { id: Date.now(), timestamp: new Date().toLocaleTimeString(), level: 'INFO', message: `Admin created user: ${user.email}`, source: 'AdminPanel' }]);
  };

  const handleAddService = () => {
    if (!newService.name) return;
    const service: ServiceData = {
      id: `s${Date.now()}`,
      name: newService.name,
      category: newService.category,
      status: newService.status as any,
      projects: 0,
      revenue: '$0',
      icon: <Layers size={20} className="text-slate-500" />
    };
    setServices([...services, service]);
    setIsServiceModalOpen(false);
    setNewService({ name: '', category: 'AI', status: 'Active', price: '' });
  };

  const handleAddCourse = () => {
    if (!newCourse.title) return;
    const course: CourseData = {
      id: `c${Date.now()}`,
      title: newCourse.title,
      status: newCourse.status as any,
      modules: newCourse.modules,
      students: 0,
      rating: 0
    };
    setCourses([...courses, course]);
    setIsCourseModalOpen(false);
    setNewCourse({ title: '', modules: 6, status: 'Draft', difficulty: 'Beginner' });
  };

  const deleteUser = (id: number) => {
    if(window.confirm('Delete this user?')) {
      setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const StatusBadge = ({ status }: { status: string }) => {
    const styles: Record<string, string> = {
      Active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      Pending: 'bg-amber-100 text-amber-700 border-amber-200',
      Inactive: 'bg-slate-100 text-slate-500 border-slate-200',
      Maintenance: 'bg-rose-100 text-rose-700 border-rose-200',
      Live: 'bg-blue-100 text-blue-700 border-blue-200',
      Draft: 'bg-slate-100 text-slate-500 border-slate-200',
      Archived: 'bg-gray-100 text-gray-500 border-gray-200',
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border ${styles[status] || 'bg-slate-100'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#0A1B3F] font-sans flex relative overflow-hidden">
      
      {/* --- Sidebar Navigation --- */}
      <aside className={`
        fixed md:sticky top-0 left-0 z-40 h-screen w-72 bg-white border-r border-slate-200 flex flex-col shadow-xl md:shadow-none transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
         <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0A1B3F] flex items-center justify-center text-white shadow-lg shadow-indigo-900/20">
              <Shield size={18} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-bold text-[#0A1B3F] tracking-tight leading-none text-lg">AXIS <span className="font-light">ADMIN</span></h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Mission Control</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-slate-400">
            <X size={20} />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-4 mt-2">Main Module</div>
          {[
            { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
            { id: 'users', label: 'User Management', icon: <Users size={18} /> },
            { id: 'services', label: 'Service Hub', icon: <Globe size={18} /> },
            { id: 'content', label: 'Courses & Content', icon: <BookOpen size={18} /> },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => { setActiveTab(item.id as any); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm group ${
                activeTab === item.id 
                ? 'bg-[#0A1B3F] text-white shadow-md shadow-indigo-900/10' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-[#0A1B3F]'
              }`}
            >
              {item.icon} 
              {item.label}
              {activeTab === item.id && <ChevronRight size={14} className="ml-auto opacity-50" />}
            </button>
          ))}
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-4 mt-6">Technical</div>
          <button 
              onClick={() => { setActiveTab('system'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
                activeTab === 'system' 
                ? 'bg-[#0A1B3F] text-white shadow-md' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-[#0A1B3F]'
              }`}
            >
              <Activity size={18} /> System Health
          </button>
          <button 
              onClick={() => { setActiveTab('settings'); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
                activeTab === 'settings' 
                ? 'bg-[#0A1B3F] text-white shadow-md' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-[#0A1B3F]'
              }`}
            >
              <Settings size={18} /> Global Config
          </button>
        </nav>
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <button onClick={() => setView(ViewState.HOME)} className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-white hover:text-[#0A1B3F] hover:border-[#0A1B3F] transition-all font-bold text-xs bg-white">
            <ChevronLeft size={14} /> Exit to App
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 h-screen overflow-y-auto bg-[#F9FAFB] relative scroll-smooth">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 md:hidden">
            <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-[#0A1B3F]">
              <Menu size={24} />
            </button>
            <span className="font-bold text-[#0A1B3F]">AXIS ADMIN</span>
          </div>
          <div className="hidden md:flex flex-col">
            <h2 className="text-xl font-bold text-[#0A1B3F] capitalize">{activeTab.replace('-', ' ')}</h2>
            <p className="text-xs text-slate-400 font-medium">System Build v2.4.0</p>
          </div>
          <div className="flex items-center gap-3 md:gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Search..." className="bg-slate-100 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00E0FF]/50 text-[#0A1B3F] w-64 transition-all" />
            </div>
            <button className="relative p-2 text-slate-400 hover:text-[#0A1B3F] hover:bg-slate-100 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
            </button>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 pb-20">
          
          {/* --- OVERVIEW TAB --- */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                  { label: 'Total Revenue', value: '$124,592', change: '+12.5%', icon: <DollarSign size={20} />, color: 'text-[#D5FF2F] bg-[#0A1B3F]' },
                  { label: 'Total Users', value: users.length.toString(), change: '+8.2%', icon: <Users size={20} />, color: 'text-[#00E0FF] bg-blue-50' },
                  { label: 'Avg. Conversion', value: '4.2%', change: '+0.5%', icon: <PieChart size={20} />, color: 'text-[#8A2BE2] bg-purple-50' },
                  { label: 'System Uptime', value: '99.9%', change: 'Stable', icon: <Activity size={20} />, color: 'text-emerald-500 bg-emerald-50' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-3 rounded-xl ${stat.color} shadow-sm`}>{stat.icon}</div>
                      <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-green-100 text-green-700">{stat.change}</span>
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-[#0A1B3F] mb-1">{stat.value}</div>
                    <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Main Analytics Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200/60 relative overflow-hidden flex flex-col">
                   <div className="flex justify-between items-start mb-8">
                     <div>
                        <h3 className="text-lg font-bold text-[#0A1B3F] flex items-center gap-2">
                           <BarChart size={20} /> Revenue Analytics
                        </h3>
                        <p className="text-xs text-slate-500">Monthly breakdown across all service lines</p>
                     </div>
                     <button className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0A1B3F] text-white">2025 Report</button>
                   </div>
                   
                   <div className="h-64 flex items-end gap-2 md:gap-4 px-2 pb-4 flex-1">
                     {[35, 45, 40, 60, 55, 75, 70, 85, 80, 95, 90, 100].map((h, i) => (
                       <div key={i} className="flex-1 flex flex-col justify-end group relative h-full">
                         <div 
                            className="w-full bg-[#0A1B3F] rounded-t-lg hover:bg-[#00E0FF] transition-all duration-300 relative" 
                            style={{ height: `${h}%`, opacity: 0.8 + (i/40) }}
                         ></div>
                       </div>
                     ))}
                   </div>
                   <div className="flex justify-between text-[10px] md:text-xs text-slate-400 mt-2 px-2 font-bold uppercase">
                     {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m => <span key={m}>{m}</span>)}
                   </div>
                </div>

                {/* Traffic Sources */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200/60 flex flex-col">
                   <h3 className="text-lg font-bold text-[#0A1B3F] mb-6">Traffic Sources</h3>
                   <div className="space-y-6 flex-1">
                      {[
                        { label: 'Direct', val: 45, color: 'bg-[#0A1B3F]' },
                        { label: 'Social Media', val: 32, color: 'bg-[#00E0FF]' },
                        { label: 'Referral', val: 15, color: 'bg-[#8A2BE2]' },
                        { label: 'Organic Search', val: 8, color: 'bg-[#D5FF2F]' }
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm font-bold text-[#0A1B3F] mb-2">
                            <span>{item.label}</span>
                            <span>{item.val}%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }} />
                          </div>
                        </div>
                      ))}
                   </div>
                   <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
                     <div className="flex items-center gap-2">
                       <Smartphone size={16} className="text-slate-400" />
                       <span className="text-xs font-bold text-slate-500">Mobile: 65%</span>
                     </div>
                     <div className="flex items-center gap-2">
                       <Wifi size={16} className="text-slate-400" />
                       <span className="text-xs font-bold text-slate-500">Desktop: 35%</span>
                     </div>
                   </div>
                </div>
              </div>

              {/* Activity Feed */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200/60">
                 <h3 className="text-lg font-bold text-[#0A1B3F] mb-6">Recent System Activity</h3>
                 <div className="space-y-4">
                   {recentActivity.map((activity) => (
                     <div key={activity.id} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors border-b border-slate-50 last:border-0">
                       <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 
                         ${activity.type === 'sale' ? 'bg-[#D5FF2F]/20 text-[#0A1B3F]' : 
                           activity.type === 'alert' ? 'bg-red-100 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
                         {activity.type === 'sale' ? <DollarSign size={18} /> : activity.type === 'alert' ? <AlertCircle size={18} /> : <Users size={18} />}
                       </div>
                       <div className="flex-1">
                         <p className="font-bold text-[#0A1B3F] text-sm">{activity.text}</p>
                         <p className="text-xs text-slate-400">{activity.time}</p>
                       </div>
                       <button className="text-slate-300 hover:text-[#0A1B3F]"><ChevronRight size={16} /></button>
                     </div>
                   ))}
                 </div>
              </div>
            </div>
          )}

          {/* --- USERS TAB --- */}
          {activeTab === 'users' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                 <div className="flex items-center gap-3 w-full md:w-auto">
                   <div className="relative flex-1 md:w-80">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input 
                         value={searchQuery}
                         onChange={(e) => setSearchQuery(e.target.value)}
                         placeholder="Filter users..." 
                         className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#0A1B3F] transition-all"
                      />
                   </div>
                 </div>
                 <button 
                  onClick={() => setIsUserModalOpen(true)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A1B3F] text-white rounded-xl text-sm font-bold shadow-lg hover:bg-[#8A2BE2] transition-colors"
                 >
                   <Plus size={16} /> Add User
                 </button>
               </div>

               <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                 <div className="overflow-x-auto">
                   <table className="w-full text-left min-w-[800px]">
                     <thead className="bg-slate-50/50 border-b border-slate-100 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                       <tr>
                         <th className="px-6 py-4">User Identity</th>
                         <th className="px-6 py-4">Role</th>
                         <th className="px-6 py-4">Status</th>
                         <th className="px-6 py-4">Spend</th>
                         <th className="px-6 py-4 text-right">Actions</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                       {filteredUsers.map((user) => (
                         <tr key={user.id} className="hover:bg-slate-50/80 transition-colors group">
                           <td className="px-6 py-4">
                             <div className="flex items-center gap-3">
                               <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 border border-slate-200">
                                 {user.name.charAt(0)}
                               </div>
                               <div>
                                 <div className="font-bold text-[#0A1B3F] text-sm">{user.name}</div>
                                 <div className="text-xs text-slate-400">{user.email}</div>
                               </div>
                             </div>
                           </td>
                           <td className="px-6 py-4"><span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded">{user.role}</span></td>
                           <td className="px-6 py-4"><StatusBadge status={user.status} /></td>
                           <td className="px-6 py-4 text-sm font-bold text-[#0A1B3F]">{user.spend}</td>
                           <td className="px-6 py-4 text-right">
                             <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                               <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-red-500" onClick={() => deleteUser(user.id)}><Trash2 size={14} /></button>
                             </div>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
               </div>
             </div>
          )}

          {/* --- SERVICES TAB --- */}
          {activeTab === 'services' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="text-2xl font-bold text-[#0A1B3F]">Service Portfolio</h2>
                 <button onClick={() => setIsServiceModalOpen(true)} className="px-5 py-2.5 bg-[#0A1B3F] text-white rounded-xl font-bold text-sm hover:bg-[#00E0FF] hover:text-[#0A1B3F] transition-colors flex items-center gap-2">
                     <Plus size={16} /> Add Service
                  </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service) => (
                  <div key={service.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:border-[#00E0FF]/50 transition-colors group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm text-[#0A1B3F]">
                          {service.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-[#0A1B3F] text-lg">{service.name}</h3>
                          <p className="text-xs text-slate-400 font-bold uppercase">{service.category}</p>
                        </div>
                      </div>
                      <StatusBadge status={service.status} />
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="text-xs text-slate-400 font-bold uppercase mb-1">Projects</div>
                        <div className="text-xl font-bold text-[#0A1B3F]">{service.projects}</div>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="text-xs text-slate-400 font-bold uppercase mb-1">Revenue</div>
                        <div className="text-xl font-bold text-[#0A1B3F]">{service.revenue}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* --- COURSES TAB --- */}
          {activeTab === 'content' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-[#0A1B3F]">Course Management</h2>
                  <button onClick={() => setIsCourseModalOpen(true)} className="px-5 py-2.5 bg-[#0A1B3F] text-white rounded-xl font-bold text-sm hover:bg-[#00E0FF] hover:text-[#0A1B3F] transition-colors flex items-center gap-2">
                     <Plus size={16} /> New Course
                  </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map((c, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group relative">
                      <div className="flex justify-between items-start mb-4">
                        <StatusBadge status={c.status} />
                        <button className="text-slate-300 hover:text-[#0A1B3F]"><Settings size={18}/></button>
                      </div>
                      <h3 className="text-lg font-bold text-[#0A1B3F] mb-2">{c.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                         <span className="flex items-center gap-1"><Users size={14} /> {c.students}</span>
                         <span className="flex items-center gap-1"><Layers size={14} /> {c.modules} Mods</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 rounded-full mb-4">
                         <div className="h-full bg-[#00E0FF]" style={{width: `${c.rating * 20}%`}}></div>
                      </div>
                    </div>
                  ))}
               </div>
             </div>
          )}

          {/* --- SYSTEM TAB --- */}
          {activeTab === 'system' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
                   <div className="w-48 h-48 rounded-full border-[12px] border-slate-100 flex items-center justify-center relative mb-6">
                       <div className="text-4xl font-bold text-[#0A1B3F]">{serverLoad.toFixed(0)}%</div>
                   </div>
                   <h3 className="text-xl font-bold text-[#0A1B3F] mb-1">CPU Load</h3>
                   <span className="text-sm font-medium text-slate-500">{serverLoad > 90 ? 'Critical' : 'Operational'}</span>
                </div>
              </div>
              <div className="lg:col-span-2 bg-[#050A20] rounded-3xl border border-[#0A1B3F] shadow-2xl flex flex-col overflow-hidden h-[600px]">
                <div className="bg-white/5 p-4 border-b border-white/10 flex justify-between items-center">
                   <div className="flex items-center gap-2">
                     <Terminal size={16} className="text-[#00E0FF]" />
                     <span className="text-xs font-bold text-white uppercase tracking-wider">Live Logs</span>
                   </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-xs">
                  {logs.map((log) => (
                    <div key={log.id} className="flex gap-3 text-slate-300">
                      <span className="text-slate-500">[{log.timestamp}]</span>
                      <span className={log.level === 'ERROR' ? 'text-red-500' : 'text-blue-400'}>{log.level}</span>
                      <span>{log.message}</span>
                    </div>
                  ))}
                  <div ref={logEndRef} />
                </div>
              </div>
            </div>
          )}

          {/* --- SETTINGS TAB --- */}
          {activeTab === 'settings' && (
             <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold text-[#0A1B3F]">Global Configuration</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <h3 className="font-bold text-slate-700 border-b border-slate-100 pb-2">General Settings</h3>
                      <div className="flex items-center justify-between">
                         <span className="text-sm text-slate-600">Maintenance Mode</span>
                         <input type="checkbox" className="toggle-checkbox" />
                      </div>
                      <div className="flex items-center justify-between">
                         <span className="text-sm text-slate-600">Public Registration</span>
                         <input type="checkbox" defaultChecked className="toggle-checkbox" />
                      </div>
                      <div className="flex items-center justify-between">
                         <span className="text-sm text-slate-600">Beta Features</span>
                         <input type="checkbox" className="toggle-checkbox" />
                      </div>
                   </div>

                   <div className="space-y-4">
                      <h3 className="font-bold text-slate-700 border-b border-slate-100 pb-2">API Configuration</h3>
                      <div className="space-y-2">
                         <label className="text-xs font-bold text-slate-500 uppercase">Gemini API Key</label>
                         <input type="password" value="************************" disabled className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-sm" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-bold text-slate-500 uppercase">Webhook Endpoint</label>
                         <input type="text" value="https://api.axislabs.com/v1/hooks" disabled className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-sm text-slate-600" />
                      </div>
                   </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                   <button className="px-6 py-3 bg-[#0A1B3F] text-white rounded-xl font-bold text-sm hover:bg-[#00E0FF] hover:text-[#0A1B3F] transition-colors">
                      Save Changes
                   </button>
                </div>
             </div>
          )}

        </div>
      </main>

      {/* --- MODALS --- */}
      
      {/* Add User Modal */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-bold text-[#0A1B3F] mb-6">Add New User</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Full Name</label>
                <input 
                  value={newUser.name}
                  onChange={e => setNewUser({...newUser, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none" 
                  placeholder="John Doe" 
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Email</label>
                <input 
                  value={newUser.email}
                  onChange={e => setNewUser({...newUser, email: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none" 
                  placeholder="john@example.com" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Role</label>
                   <select 
                      value={newUser.role}
                      onChange={e => setNewUser({...newUser, role: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none"
                   >
                     <option>Student</option>
                     <option>Developer</option>
                     <option>Founder</option>
                     <option>Admin</option>
                   </select>
                </div>
                <div>
                   <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Status</label>
                   <select 
                      value={newUser.status}
                      onChange={e => setNewUser({...newUser, status: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none"
                   >
                     <option>Active</option>
                     <option>Pending</option>
                     <option>Inactive</option>
                   </select>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setIsUserModalOpen(false)} className="flex-1 py-3 rounded-xl border border-slate-200 font-bold text-slate-500 hover:bg-slate-50">Cancel</button>
              <button onClick={handleAddUser} className="flex-1 py-3 rounded-xl bg-[#0A1B3F] text-white font-bold hover:bg-[#00E0FF] hover:text-[#0A1B3F] transition-colors">Create User</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Service Modal */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-bold text-[#0A1B3F] mb-6">Deploy New Service</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Service Name</label>
                <input 
                  value={newService.name}
                  onChange={e => setNewService({...newService, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none" 
                  placeholder="e.g. Cloud Migration" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Category</label>
                   <select 
                      value={newService.category}
                      onChange={e => setNewService({...newService, category: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none"
                   >
                     <option>Growth</option>
                     <option>Dev</option>
                     <option>AI</option>
                     <option>Auto</option>
                   </select>
                </div>
                <div>
                   <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Status</label>
                   <select 
                      value={newService.status}
                      onChange={e => setNewService({...newService, status: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none"
                   >
                     <option>Active</option>
                     <option>Maintenance</option>
                   </select>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setIsServiceModalOpen(false)} className="flex-1 py-3 rounded-xl border border-slate-200 font-bold text-slate-500 hover:bg-slate-50">Cancel</button>
              <button onClick={handleAddService} className="flex-1 py-3 rounded-xl bg-[#0A1B3F] text-white font-bold hover:bg-[#00E0FF] hover:text-[#0A1B3F] transition-colors">Deploy</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Course Modal */}
      {isCourseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-bold text-[#0A1B3F] mb-6">Create New Course</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Course Title</label>
                <input 
                  value={newCourse.title}
                  onChange={e => setNewCourse({...newCourse, title: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none" 
                  placeholder="e.g. Advanced Python" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Modules</label>
                    <input 
                      type="number"
                      value={newCourse.modules}
                      onChange={e => setNewCourse({...newCourse, modules: parseInt(e.target.value)})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none" 
                    />
                 </div>
                 <div>
                    <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Status</label>
                    <select 
                        value={newCourse.status}
                        onChange={e => setNewCourse({...newCourse, status: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-[#00E0FF] outline-none"
                    >
                      <option>Draft</option>
                      <option>Live</option>
                      <option>Archived</option>
                    </select>
                 </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setIsCourseModalOpen(false)} className="flex-1 py-3 rounded-xl border border-slate-200 font-bold text-slate-500 hover:bg-slate-50">Cancel</button>
              <button onClick={handleAddCourse} className="flex-1 py-3 rounded-xl bg-[#0A1B3F] text-white font-bold hover:bg-[#00E0FF] hover:text-[#0A1B3F] transition-colors">Create</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
