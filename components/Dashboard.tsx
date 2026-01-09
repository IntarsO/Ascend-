import React, { useState, useEffect } from 'react';
import { generateDailyPlan } from '../services/geminiService';
import { DailyPlan, FocusArea, UserState } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Loader2, CheckCircle2, Circle, Sun, Calendar, BookOpen, User, RefreshCw, LogOut, ChevronDown } from 'lucide-react';

interface DashboardProps {
  user: UserState;
  onLogout: () => void;
  onUpdateFocusArea: (area: FocusArea) => void;
}

// Simulated data for the chart
const chartData = [
  { name: 'Mon', score: 65 },
  { name: 'Tue', score: 59 },
  { name: 'Wed', score: 80 },
  { name: 'Thu', score: 81 },
  { name: 'Fri', score: 56 },
  { name: 'Sat', score: 95 },
  { name: 'Sun', score: 90 },
];

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onUpdateFocusArea }) => {
  const [dailyPlan, setDailyPlan] = useState<DailyPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'plan' | 'journal' | 'profile'>('plan');
  const [journalEntry, setJournalEntry] = useState('');

  // Fetch plan on mount or when user focus area changes
  useEffect(() => {
    fetchPlan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.focusArea]);

  const fetchPlan = async () => {
    setLoading(true);
    const plan = await generateDailyPlan(user.focusArea, user.name);
    setDailyPlan(plan);
    setLoading(false);
  };

  const toggleTask = (taskId: string) => {
    if (!dailyPlan) return;
    const updatedTasks = dailyPlan.tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    );
    setDailyPlan({ ...dailyPlan, tasks: updatedTasks });
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-teal-600 rounded-lg p-1.5 text-white">
            <Sun size={20} />
          </div>
          <span className="font-serif font-bold text-xl text-slate-800">Ascend</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline text-sm text-slate-500">Welcome, {user.name}</span>
          <button onClick={onLogout} className="text-slate-400 hover:text-slate-600">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar (Desktop) / Bottom Bar (Mobile) */}
        <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 p-4 gap-2">
          <button 
            onClick={() => setActiveTab('plan')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeTab === 'plan' ? 'bg-teal-50 text-teal-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Calendar size={20} /> Today's Plan
          </button>
          <button 
            onClick={() => setActiveTab('journal')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeTab === 'journal' ? 'bg-teal-50 text-teal-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <BookOpen size={20} /> Journal & Stats
          </button>
          <button 
             onClick={() => setActiveTab('profile')}
             className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeTab === 'profile' ? 'bg-teal-50 text-teal-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <User size={20} /> Profile
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          
          {activeTab === 'plan' && (
            <div className="max-w-3xl mx-auto space-y-8">
              <header className="flex justify-between items-end">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">Good Morning, {user.name.split(' ')[0]}</h1>
                  <p className="text-slate-500">Here is your personalized focus for <span className="font-semibold text-teal-600">{user.focusArea}</span>.</p>
                </div>
                <button 
                  onClick={fetchPlan}
                  disabled={loading}
                  className="flex items-center gap-2 text-sm text-teal-600 hover:text-teal-700 disabled:opacity-50"
                >
                  <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                  Refresh Plan
                </button>
              </header>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <Loader2 size={40} className="animate-spin text-teal-500 mb-4" />
                  <p className="text-slate-400">Consulting AI for your daily optimization...</p>
                </div>
              ) : dailyPlan ? (
                <>
                  {/* Affirmation Card */}
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-600 rounded-2xl p-8 text-white shadow-lg transform hover:scale-[1.01] transition duration-500">
                    <div className="flex items-center gap-2 mb-4 opacity-80 text-sm font-medium uppercase tracking-widest">
                      <Sun size={16} /> Daily Affirmation
                    </div>
                    <p className="text-2xl md:text-3xl font-serif leading-relaxed">"{dailyPlan.affirmation}"</p>
                  </div>

                  {/* Tasks & Tip */}
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Task List */}
                    <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                      <h2 className="text-xl font-bold text-slate-900 mb-6">Today's Priorities</h2>
                      <div className="space-y-4">
                        {dailyPlan.tasks.map((task) => (
                          <div 
                            key={task.id}
                            onClick={() => toggleTask(task.id)}
                            className={`flex items-start gap-4 p-4 rounded-xl cursor-pointer transition border ${
                              task.completed 
                                ? 'bg-slate-50 border-slate-100' 
                                : 'bg-white border-slate-200 hover:border-teal-300 hover:shadow-md'
                            }`}
                          >
                            <div className={`mt-1 ${task.completed ? 'text-green-500' : 'text-slate-300'}`}>
                              {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                            </div>
                            <div>
                              <p className={`text-lg ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                                {task.text}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quick Tip */}
                    <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
                      <h3 className="font-bold text-orange-900 mb-3">Daily Wisdom</h3>
                      <p className="text-orange-800 italic leading-relaxed">
                        {dailyPlan.focusTip}
                      </p>
                      <div className="mt-6 pt-6 border-t border-orange-200">
                        <p className="text-xs text-orange-600 font-semibold uppercase">Focus: {user.focusArea}</p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center text-red-500">Failed to load plan. Please try again.</div>
              )}
            </div>
          )}

          {activeTab === 'journal' && (
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-2xl font-bold text-slate-900">Your Progress & Reflections</h2>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-semibold mb-6">Productivity Score (Last 7 Days)</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#0d9488" 
                        strokeWidth={3} 
                        dot={{fill: '#0d9488', strokeWidth: 2, r: 4, stroke: '#fff'}}
                        activeDot={{r: 6}}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-semibold mb-4">Evening Reflection</h3>
                <textarea
                  className="w-full p-4 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none min-h-[150px] resize-y"
                  placeholder="How did today go? Did you overcome procrastination? How was your sleep?"
                  value={journalEntry}
                  onChange={(e) => setJournalEntry(e.target.value)}
                />
                <div className="flex justify-end mt-4">
                  <button className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition">
                    Save Entry
                  </button>
                </div>
              </div>
            </div>
          )}

           {activeTab === 'profile' && (
            <div className="max-w-xl mx-auto space-y-6">
               <h2 className="text-2xl font-bold text-slate-900">Your Profile</h2>
               
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                 <div className="h-16 w-16 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 text-2xl font-bold">
                   {user.name.charAt(0)}
                 </div>
                 <div>
                   <h3 className="text-xl font-bold">{user.name}</h3>
                   <p className="text-slate-500">Member since {new Date().toLocaleDateString()}</p>
                 </div>
               </div>

               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-slate-900">Primary Focus Area</h3>
                    <p className="text-slate-500 text-sm mt-1">
                      Select the area you want to improve. Your daily plan and insights will adapt to this choice.
                    </p>
                  </div>
                  
                  <div className="relative">
                    <select 
                       value={user.focusArea}
                       onChange={(e) => onUpdateFocusArea(e.target.value as FocusArea)}
                       className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-base rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 block p-4 pr-10 outline-none font-medium transition-all hover:bg-slate-100 appearance-none cursor-pointer"
                     >
                       {Object.values(FocusArea).map((area) => (
                         <option key={area} value={area}>{area}</option>
                       ))}
                     </select>
                     <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
                        <ChevronDown size={20} />
                     </div>
                  </div>
               </div>

               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <h3 className="text-lg font-bold mb-4">Available Resources</h3>
                   <div className="flex justify-between py-3 border-b border-slate-100">
                     <span className="text-slate-600">Access Level</span>
                     <span className="font-medium text-teal-600 flex items-center gap-1"><CheckCircle2 size={16}/> Full Access</span>
                   </div>
                   <div className="pt-4">
                     <h4 className="font-medium mb-3 text-sm text-slate-500 uppercase tracking-wide">Library</h4>
                     <ul className="text-sm text-slate-600 space-y-3">
                       <li className="flex items-center gap-3">
                         <div className="bg-teal-100 p-1 rounded-full"><BookOpen size={14} className="text-teal-600"/></div> 
                         Mindful Eating e-Book
                       </li>
                       <li className="flex items-center gap-3">
                         <div className="bg-teal-100 p-1 rounded-full"><BookOpen size={14} className="text-teal-600"/></div> 
                         Skills Workbook
                       </li>
                       <li className="flex items-center gap-3">
                         <div className="bg-teal-100 p-1 rounded-full"><BookOpen size={14} className="text-teal-600"/></div> 
                         The Science of Sleep
                       </li>
                     </ul>
                     <button className="mt-6 w-full py-2 border border-teal-200 text-teal-700 rounded-lg hover:bg-teal-50 text-sm font-medium transition">
                        Browse Library
                     </button>
                   </div>
               </div>
            </div>
           )}

        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden bg-white border-t border-slate-200 flex justify-around p-4 sticky bottom-0 z-20 pb-safe">
          <button 
            onClick={() => setActiveTab('plan')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'plan' ? 'text-teal-600' : 'text-slate-400'}`}
          >
            <Calendar size={24} />
            <span className="text-xs">Plan</span>
          </button>
          <button 
            onClick={() => setActiveTab('journal')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'journal' ? 'text-teal-600' : 'text-slate-400'}`}
          >
            <BookOpen size={24} />
            <span className="text-xs">Journal</span>
          </button>
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-teal-600' : 'text-slate-400'}`}
          >
            <User size={24} />
            <span className="text-xs">Profile</span>
          </button>
      </div>
    </div>
  );
};

export default Dashboard;