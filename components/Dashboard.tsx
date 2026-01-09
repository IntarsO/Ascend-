import React, { useState, useEffect } from 'react';
import { generateDailyPlan, analyzeNegativeThought, breakDownTask } from '../services/geminiService';
import { DailyPlan, FocusArea, UserState, CBTAnalysis, MicroStep } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Loader2, CheckCircle2, Circle, Sun, Calendar, BookOpen, User, RefreshCw, LogOut, ChevronDown, Brain, Sparkles, ArrowRight, Layers, Zap, Utensils, Moon, Star, Activity, Target } from 'lucide-react';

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

const focusAreaConfig = [
  {
    id: FocusArea.PROCRASTINATION,
    icon: Zap,
    label: "Procrastination",
    description: "Stop delaying and start doing with actionable micro-steps."
  },
  {
    id: FocusArea.EMOTIONAL_EATING,
    icon: Utensils,
    label: "Emotional Eating",
    description: "Heal your relationship with food and manage triggers."
  },
  {
    id: FocusArea.SLEEP,
    icon: Moon,
    label: "Sleep Optimization",
    description: "Master your circadian rhythm for deep, restorative rest."
  },
  {
    id: FocusArea.CONFIDENCE,
    icon: Star,
    label: "Self Confidence",
    description: "Build unshakable belief in your own abilities."
  },
  {
    id: FocusArea.GENERAL,
    icon: Activity,
    label: "General Growth",
    description: "A holistic approach to leveling up every aspect of life."
  }
];

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onUpdateFocusArea }) => {
  const [dailyPlan, setDailyPlan] = useState<DailyPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'plan' | 'journal' | 'profile'>('plan');
  const [journalEntry, setJournalEntry] = useState('');
  
  // CBT State
  const [thoughtInput, setThoughtInput] = useState('');
  const [cbtAnalysis, setCbtAnalysis] = useState<CBTAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Micro-Task State
  const [bigTaskInput, setBigTaskInput] = useState('');
  const [microSteps, setMicroSteps] = useState<MicroStep[]>([]);
  const [isBreakingDown, setIsBreakingDown] = useState(false);

  // Fetch plan on mount or when user focus area changes
  useEffect(() => {
    fetchPlan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.profile.focusArea]);

  const fetchPlan = async () => {
    setLoading(true);
    // Pass the full profile to the service for deeper personalization
    const plan = await generateDailyPlan(user.profile);
    setDailyPlan(plan);
    setLoading(false);
  };

  const handleCBTAnalysis = async () => {
    if (!thoughtInput.trim()) return;
    setIsAnalyzing(true);
    setCbtAnalysis(null);
    const result = await analyzeNegativeThought(thoughtInput, user.profile.focusArea);
    setCbtAnalysis(result);
    setIsAnalyzing(false);
  };

  const handleBreakDownTask = async () => {
    if (!bigTaskInput.trim()) return;
    setIsBreakingDown(true);
    setMicroSteps([]);
    const steps = await breakDownTask(bigTaskInput);
    setMicroSteps(steps);
    setIsBreakingDown(false);
  };

  const toggleTask = (taskId: string) => {
    if (!dailyPlan) return;
    const updatedTasks = dailyPlan.tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    );
    setDailyPlan({ ...dailyPlan, tasks: updatedTasks });
  };

  const toggleMicroStep = (stepId: string) => {
    setMicroSteps(microSteps.map(s => 
      s.id === stepId ? { ...s, completed: !s.completed } : s
    ));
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
          <span className="hidden md:inline text-sm text-slate-500">Welcome, {user.profile.name}</span>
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
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">Good Morning, {user.profile.name.split(' ')[0]}</h1>
                  <p className="text-slate-500">Here is your personalized focus for <span className="font-semibold text-teal-600">{user.profile.focusArea}</span>.</p>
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
                    <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100 h-min">
                      <h3 className="font-bold text-orange-900 mb-3">Daily Wisdom</h3>
                      <p className="text-orange-800 italic leading-relaxed">
                        {dailyPlan.focusTip}
                      </p>
                      <div className="mt-6 pt-6 border-t border-orange-200">
                        <p className="text-xs text-orange-600 font-semibold uppercase">Focus: {user.profile.focusArea}</p>
                      </div>
                    </div>
                  </div>

                   {/* Micro-Task Generator */}
                   <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                      <div className="bg-sky-50 p-6 border-b border-sky-100">
                         <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-sky-100 rounded-lg text-sky-600">
                               <Layers size={20} />
                            </div>
                            <h3 className="text-lg font-bold text-sky-900">Task Deconstructor</h3>
                         </div>
                         <p className="text-sky-700 text-sm">
                            Overwhelmed by a big task? Enter it below and AI will break it down into tiny, manageable steps to help you get started.
                         </p>
                      </div>
                      
                      <div className="p-6">
                         <div className="flex flex-col sm:flex-row gap-3 mb-6">
                           <input
                              type="text"
                              value={bigTaskInput}
                              onChange={(e) => setBigTaskInput(e.target.value)}
                              placeholder="e.g. Clean the entire kitchen"
                              className="flex-1 p-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none"
                              onKeyDown={(e) => e.key === 'Enter' && handleBreakDownTask()}
                           />
                           <button 
                              onClick={handleBreakDownTask}
                              disabled={isBreakingDown || !bigTaskInput.trim()}
                              className="bg-sky-600 hover:bg-sky-700 text-white font-medium px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50"
                           >
                              {isBreakingDown ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} />}
                              Break Down
                           </button>
                         </div>

                         {microSteps.length > 0 && (
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 animate-in fade-in slide-in-from-top-2">
                               <h4 className="font-semibold text-slate-700 mb-3 text-sm uppercase tracking-wide">Micro-Steps</h4>
                               <div className="space-y-2">
                                  {microSteps.map((step) => (
                                     <div 
                                        key={step.id} 
                                        onClick={() => toggleMicroStep(step.id)}
                                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${step.completed ? 'bg-slate-100 text-slate-400' : 'bg-white shadow-sm hover:shadow-md text-slate-800'}`}
                                     >
                                        <div className={step.completed ? 'text-green-500' : 'text-slate-300'}>
                                           {step.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                                        </div>
                                        <span className={step.completed ? 'line-through' : ''}>{step.text}</span>
                                     </div>
                                  ))}
                               </div>
                               <button 
                                 onClick={() => { setMicroSteps([]); setBigTaskInput(''); }}
                                 className="mt-4 text-xs text-slate-500 hover:text-slate-800 underline w-full text-center"
                               >
                                 Clear and start new task
                               </button>
                            </div>
                         )}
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
              
              {/* CBT Module */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                 <div className="bg-indigo-50 p-6 border-b border-indigo-100">
                    <div className="flex items-center gap-3 mb-2">
                       <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                          <Brain size={20} />
                       </div>
                       <h3 className="text-lg font-bold text-indigo-900">CBT Thought Challenger</h3>
                    </div>
                    <p className="text-indigo-700 text-sm">
                       Catching negative thoughts is the first step to rewiring your brain. Write down what's bothering you, and let's find a healthier perspective.
                    </p>
                 </div>
                 
                 <div className="p-6">
                    {!cbtAnalysis ? (
                       <div className="space-y-4">
                          <label className="block text-sm font-medium text-slate-700">What is the negative thought or belief?</label>
                          <textarea
                             value={thoughtInput}
                             onChange={(e) => setThoughtInput(e.target.value)}
                             placeholder="e.g., 'I will never finish this project on time and everyone will think I'm lazy.'"
                             className="w-full p-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none min-h-[100px] resize-y"
                          />
                          <button 
                             onClick={handleCBTAnalysis}
                             disabled={isAnalyzing || !thoughtInput.trim()}
                             className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition disabled:opacity-50"
                          >
                             {isAnalyzing ? (
                                <><Loader2 size={18} className="animate-spin" /> Analyzing Pattern...</>
                             ) : (
                                <><Sparkles size={18} /> Reframe Thought</>
                             )}
                          </button>
                       </div>
                    ) : (
                       <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                          <div className="flex flex-col md:flex-row gap-6">
                             <div className="flex-1 bg-red-50 p-4 rounded-xl border border-red-100">
                                <h4 className="text-xs font-bold text-red-500 uppercase tracking-wide mb-2">Identified Distortion</h4>
                                <p className="font-bold text-slate-800 text-lg">{cbtAnalysis.distortion}</p>
                             </div>
                             <div className="hidden md:flex items-center text-slate-300">
                                <ArrowRight size={24} />
                             </div>
                             <div className="flex-1 bg-green-50 p-4 rounded-xl border border-green-100">
                                <h4 className="text-xs font-bold text-green-600 uppercase tracking-wide mb-2">Healthy Reframe</h4>
                                <p className="text-slate-800 italic">"{cbtAnalysis.reframe}"</p>
                             </div>
                          </div>
                          <button 
                             onClick={() => { setCbtAnalysis(null); setThoughtInput(''); }}
                             className="text-sm text-slate-500 hover:text-slate-800 underline"
                          >
                             Challenge another thought
                          </button>
                       </div>
                    )}
                 </div>
              </div>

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
                   {user.profile.name.charAt(0)}
                 </div>
                 <div>
                   <h3 className="text-xl font-bold">{user.profile.name}</h3>
                   <p className="text-slate-500">Member since {new Date().toLocaleDateString()}</p>
                 </div>
               </div>

               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-slate-900">Primary Focus Area</h3>
                    <p className="text-slate-500 text-sm mt-1">
                      Select the area you want to improve. Your daily plan and insights will adapt to this choice.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {focusAreaConfig.map((item) => {
                      const isSelected = user.profile.focusArea === item.id;
                      return (
                        <div
                          key={item.id}
                          onClick={() => onUpdateFocusArea(item.id)}
                          className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center gap-4 ${
                            isSelected 
                              ? 'border-teal-500 bg-teal-50 shadow-md' 
                              : 'border-slate-100 bg-white hover:border-teal-200 hover:shadow-sm'
                          }`}
                        >
                          <div className={`p-3 rounded-full flex-shrink-0 ${isSelected ? 'bg-teal-200 text-teal-700' : 'bg-slate-100 text-slate-500'}`}>
                            <item.icon size={24} />
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-bold ${isSelected ? 'text-teal-900' : 'text-slate-800'}`}>{item.label}</h4>
                            <p className="text-sm text-slate-500">{item.description}</p>
                          </div>
                          {isSelected && (
                            <div className="absolute top-4 right-4 text-teal-600">
                              <CheckCircle2 size={20} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
               </div>

               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Target size={20}/> Your Goals</h3>
                   <div className="space-y-4">
                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                         <span className="text-xs uppercase tracking-wide text-slate-400 font-bold">Specific Goal</span>
                         <p className="text-slate-800 font-medium">{user.profile.specificGoal}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                         <span className="text-xs uppercase tracking-wide text-slate-400 font-bold">Motivation</span>
                         <p className="text-slate-800 font-medium">{user.profile.motivationSource}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                         <span className="text-xs uppercase tracking-wide text-slate-400 font-bold">Primary Challenge</span>
                         <p className="text-slate-800 font-medium">{user.profile.primaryChallenge}</p>
                      </div>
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