
import React, { useState } from 'react';
import { ViewState } from '../types';
import { User, MapPin, Link as LinkIcon, Settings, Award, BookOpen, Camera, CheckCircle, Clock, Save, X, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useProgress } from '../contexts/ProgressContext';

interface ProfileProps {
  setView: (view: ViewState) => void;
}

const Profile: React.FC<ProfileProps> = ({ setView }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'settings'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const { user, updateProfile, logout } = useAuth();
  const { getCourseProgress } = useProgress();

  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    role: user?.role || 'student',
    location: 'San Francisco, CA', // Placeholder as not in base user model
    website: 'github.com/user'
  });

  const handleSave = () => {
    updateProfile({ name: editForm.name, role: editForm.role as any });
    setIsEditing(false);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#FDFDFD] pt-24 pb-20 px-4 md:px-6 animate-in fade-in duration-500">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-[#0A1B3F]/5 to-transparent pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Profile Header */}
        <div className="glass-premium rounded-[2.5rem] p-8 md:p-10 mb-8 border border-[#0A1B3F]/10 relative overflow-hidden">
           {/* Cover Image */}
           <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-[#00E0FF]/20 to-[#8A2BE2]/20" />
           
           <div className="relative pt-16 flex flex-col md:flex-row items-start md:items-end gap-6">
             {/* Avatar */}
             <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-xl bg-white p-1 relative group cursor-pointer">
               <img 
                 src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop"} 
                 alt="Profile" 
                 className="w-full h-full rounded-full object-cover"
               />
               <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <Camera size={24} className="text-white" />
               </div>
               <div className="absolute bottom-1 right-1 w-6 h-6 bg-[#00E0FF] border-2 border-white rounded-full flex items-center justify-center">
                 <CheckCircle size={14} className="text-[#0A1B3F]" />
               </div>
             </div>

             {/* Info */}
             <div className="flex-1 w-full">
               {isEditing ? (
                 <div className="space-y-3 max-w-md">
                   <input 
                     value={editForm.name} 
                     onChange={e => setEditForm({...editForm, name: e.target.value})}
                     className="text-3xl font-bold text-[#0A1B3F] bg-transparent border-b border-slate-300 focus:border-[#00E0FF] outline-none w-full"
                   />
                   <div className="flex gap-2">
                     <select 
                        value={editForm.role}
                        onChange={e => setEditForm({...editForm, role: e.target.value})}
                        className="bg-white border border-slate-200 rounded px-2 py-1 text-sm text-slate-600"
                     >
                        <option value="student">Student</option>
                        <option value="developer">Developer</option>
                        <option value="founder">Founder</option>
                     </select>
                   </div>
                 </div>
               ) : (
                 <>
                   <h1 className="text-3xl md:text-4xl font-bold text-[#0A1B3F] mb-2">{user.name}</h1>
                   <p className="text-slate-500 font-medium mb-4 capitalize">{user.role}</p>
                 </>
               )}
               
               <div className="flex flex-wrap gap-4 text-sm text-slate-400 font-medium">
                 <div className="flex items-center gap-1">
                   <MapPin size={16} className="text-[#8A2BE2]" /> {editForm.location}
                 </div>
                 <div className="flex items-center gap-1">
                   <LinkIcon size={16} className="text-[#00E0FF]" /> {editForm.website}
                 </div>
                 <div className="flex items-center gap-1">
                   <Clock size={16} className="text-[#0A1B3F]" /> Joined {user.joined}
                 </div>
               </div>
             </div>

             {/* Action */}
             <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <button onClick={() => setIsEditing(false)} className="px-4 py-3 bg-white text-slate-500 rounded-xl font-bold text-sm border border-slate-200 hover:bg-slate-50 transition-colors">
                      Cancel
                    </button>
                    <button onClick={handleSave} className="px-6 py-3 bg-[#0A1B3F] text-white rounded-xl font-bold text-sm hover:bg-[#00E0FF] hover:text-[#0A1B3F] transition-colors shadow-lg flex items-center gap-2">
                      <Save size={18} /> Save Changes
                    </button>
                  </>
                ) : (
                  <button onClick={() => setIsEditing(true)} className="px-6 py-3 bg-[#0A1B3F] text-white rounded-xl font-bold text-sm hover:bg-[#8A2BE2] transition-colors shadow-lg flex items-center gap-2">
                    <Settings size={18} /> Edit Profile
                  </button>
                )}
             </div>
           </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-slate-200 mb-8 px-4">
           {['overview', 'courses', 'settings'].map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab as any)}
               className={`pb-4 text-sm font-bold uppercase tracking-wider transition-all relative ${
                 activeTab === tab ? 'text-[#0A1B3F]' : 'text-slate-400 hover:text-[#0A1B3F]'
               }`}
             >
               {tab}
               {activeTab === tab && (
                 <div className="absolute bottom-0 left-0 w-full h-1 bg-[#00E0FF] rounded-t-full" />
               )}
             </button>
           ))}
        </div>

        {activeTab === 'settings' ? (
           <div className="glass-card-depth p-8 rounded-3xl border border-[#0A1B3F]/5 max-w-2xl">
              <h3 className="font-bold text-[#0A1B3F] text-xl mb-6">Account Settings</h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                   <div>
                     <h4 className="font-bold text-[#0A1B3F]">Notifications</h4>
                     <p className="text-xs text-slate-500">Receive email updates about your progress</p>
                   </div>
                   <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                      <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-[#0A1B3F]" />
                      <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer"></label>
                   </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl">
                   <h4 className="font-bold text-[#0A1B3F] mb-4">Change Password</h4>
                   <div className="space-y-3">
                      <input type="password" placeholder="Current Password" className="w-full p-2 rounded border border-slate-200 text-sm" />
                      <input type="password" placeholder="New Password" className="w-full p-2 rounded border border-slate-200 text-sm" />
                      <button className="px-4 py-2 bg-[#0A1B3F] text-white rounded-lg text-xs font-bold">Update Password</button>
                   </div>
                </div>

                <div className="p-4 border border-red-100 bg-red-50 rounded-xl flex items-center justify-between">
                   <div>
                     <h4 className="font-bold text-red-600">Delete Account</h4>
                     <p className="text-xs text-red-400">Permanently remove your data</p>
                   </div>
                   <button className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors">
                     <Trash2 size={20} />
                   </button>
                </div>
              </div>
           </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Stats */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Trajectory Section */}
              <div className="glass-card-depth p-8 rounded-3xl border border-[#0A1B3F]/5">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-bold text-[#0A1B3F] text-xl flex items-center gap-2">
                    <TrendingUp className="text-[#00E0FF]" /> Your Trajectory
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-[#0A1B3F] text-white text-xs font-bold">LEVEL 1</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: 'Skill Acquisition', val: '12%', color: 'bg-[#00E0FF]' },
                    { label: 'Vetting Status', val: 'Pending', color: 'bg-[#8A2BE2]' },
                    { label: 'Project Access', val: 'Locked', color: 'bg-slate-300' }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/50 p-6 rounded-2xl border border-[#0A1B3F]/10">
                      <p className="text-xs text-slate-400 font-bold uppercase mb-2">{stat.label}</p>
                      <p className="text-2xl font-bold text-[#0A1B3F] mb-3">{stat.val}</p>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${stat.color} w-[12%]`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Courses List */}
              <div>
                <h3 className="font-bold text-[#0A1B3F] text-lg mb-6 flex items-center gap-2">
                  <BookOpen size={20} className="text-[#8A2BE2]" /> In Progress
                </h3>
                <div className="space-y-4">
                  {[
                    { id: 'c1', title: 'AI Agents: Foundations', total: '6 Modules' },
                    { id: 'c4', title: 'Workflow Automation', total: '6 Modules' }
                  ].map((course, i) => {
                    const progress = getCourseProgress(course.id);
                    return (
                      <div key={i} className="glass-premium p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-[#00E0FF]/30 transition-all" onClick={() => setView(ViewState.LEARNING_PORTAL)}>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-[#0A1B3F] group-hover:text-white transition-colors">
                            <BookOpen size={20} />
                          </div>
                          <div>
                            <h4 className="font-bold text-[#0A1B3F]">{course.title}</h4>
                            <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mt-1">
                              <span>{course.total}</span>
                              <span className="w-1 h-1 rounded-full bg-slate-300" />
                              <span>{progress > 0 ? 'In Progress' : 'Not Started'}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="w-32 text-right">
                           <span className="text-sm font-bold text-[#0A1B3F] block mb-1">{progress}%</span>
                           <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                             <div className="h-full bg-[#00E0FF]" style={{width: `${progress}%`}} />
                           </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Column: Certificates / Sidebar */}
            <div className="space-y-8">
              <div className="glass-premium p-8 rounded-3xl border border-[#0A1B3F]/5">
                <h3 className="font-bold text-[#0A1B3F] text-lg mb-6 flex items-center gap-2">
                  <Award size={20} className="text-[#D5FF2F]" /> Achievements
                </h3>
                
                <div className="space-y-4 text-center py-8">
                  <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-300 mb-4">
                     <Award size={32} />
                  </div>
                  <p className="text-sm font-medium text-slate-500">No certificates earned yet.</p>
                  <button 
                    onClick={() => setView(ViewState.LEARN)}
                    className="text-[#00E0FF] text-sm font-bold hover:underline"
                  >
                    Browse Catalog
                  </button>
                </div>
              </div>
              
              <div className="bg-[#0A1B3F] p-8 rounded-3xl text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-[#8A2BE2] rounded-full blur-[50px] opacity-20" />
                 <h3 className="font-bold text-lg mb-2 relative z-10">Get Vetted</h3>
                 <p className="text-slate-300 text-sm mb-6 relative z-10">
                   Complete the "Concept to Code" challenge to unlock paid project opportunities.
                 </p>
                 <button className="w-full py-3 bg-white text-[#0A1B3F] rounded-xl font-bold text-sm hover:bg-[#00E0FF] transition-colors relative z-10">
                   Start Challenge
                 </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

// Simple Icon component for the "Trajectory" header above
function TrendingUp({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="20" height="20" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

export default Profile;
