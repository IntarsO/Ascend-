import React, { useState } from 'react';
import { FocusArea, UserProfile } from '../types';
import { ArrowRight, Check, Zap, Utensils, Moon, Star, Activity, ChevronRight, User, Target, BarChart } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const focusAreaConfig = [
  { id: FocusArea.PROCRASTINATION, icon: Zap, label: "Procrastination", desc: "Stop delaying tasks" },
  { id: FocusArea.EMOTIONAL_EATING, icon: Utensils, label: "Emotional Eating", desc: "Manage food triggers" },
  { id: FocusArea.SLEEP, icon: Moon, label: "Sleep Optimization", desc: "Improve rest quality" },
  { id: FocusArea.CONFIDENCE, icon: Star, label: "Self Confidence", desc: "Build self-belief" },
  { id: FocusArea.GENERAL, icon: Activity, label: "General Growth", desc: "Overall improvement" }
];

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    stressLevel: 5,
    focusArea: FocusArea.GENERAL
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = () => {
    // Validate required fields
    if (!formData.name || !formData.focusArea) return;
    
    // Fill defaults if missing
    const finalProfile: UserProfile = {
      name: formData.name,
      focusArea: formData.focusArea,
      stressLevel: formData.stressLevel || 5,
      specificGoal: formData.specificGoal || "Improve my daily habits",
      primaryChallenge: formData.primaryChallenge || "Staying consistent",
      motivationSource: formData.motivationSource || "Personal growth"
    };
    
    onComplete(finalProfile);
  };

  const updateField = (field: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white max-w-2xl w-full rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col min-h-[600px]">
        {/* Progress Bar */}
        <div className="h-2 bg-slate-100 w-full">
          <div 
            className="h-full bg-teal-500 transition-all duration-500 ease-out"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <div className="p-8 md:p-12 flex-1 flex flex-col">
          
          {/* STEP 1: Name & Basics */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex-1 flex flex-col">
              <div className="mb-8">
                <span className="text-teal-600 font-bold tracking-wider text-xs uppercase mb-2 block">Step 1 of 4</span>
                <h2 className="text-3xl font-serif font-bold text-slate-900">Let's get to know you.</h2>
                <p className="text-slate-500 mt-2">We'll use this to personalize your daily affirmations.</p>
              </div>

              <div className="space-y-6 flex-1">
                <div>
                  <label className="block text-slate-700 font-medium mb-2">What should we call you?</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="text" 
                      value={formData.name || ''}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Your First Name"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-lg"
                      autoFocus
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button 
                  onClick={handleNext}
                  disabled={!formData.name}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next <ArrowRight size={20} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Focus Area */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex-1 flex flex-col">
              <div className="mb-8">
                <span className="text-teal-600 font-bold tracking-wider text-xs uppercase mb-2 block">Step 2 of 4</span>
                <h2 className="text-3xl font-serif font-bold text-slate-900">What is your main priority?</h2>
                <p className="text-slate-500 mt-2">Select the area you want to transform the most right now.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 overflow-y-auto">
                {focusAreaConfig.map((area) => (
                  <button
                    key={area.id}
                    onClick={() => updateField('focusArea', area.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-start gap-4 hover:shadow-md ${
                      formData.focusArea === area.id 
                        ? 'border-teal-500 bg-teal-50' 
                        : 'border-slate-100 bg-white hover:border-teal-200'
                    }`}
                  >
                    <div className={`p-3 rounded-full flex-shrink-0 ${formData.focusArea === area.id ? 'bg-teal-200 text-teal-700' : 'bg-slate-100 text-slate-500'}`}>
                      <area.icon size={20} />
                    </div>
                    <div>
                      <h4 className={`font-bold ${formData.focusArea === area.id ? 'text-teal-900' : 'text-slate-800'}`}>{area.label}</h4>
                      <p className="text-xs text-slate-500 mt-1">{area.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex justify-between pt-4 border-t border-slate-100">
                <button onClick={handleBack} className="text-slate-500 font-medium hover:text-slate-800 px-4">Back</button>
                <button 
                  onClick={handleNext}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition"
                >
                  Next <ArrowRight size={20} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Current Status & Challenges */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex-1 flex flex-col">
               <div className="mb-6">
                <span className="text-teal-600 font-bold tracking-wider text-xs uppercase mb-2 block">Step 3 of 4</span>
                <h2 className="text-3xl font-serif font-bold text-slate-900">Let's dig deeper.</h2>
                <p className="text-slate-500 mt-2">Help the AI understand your current blockers.</p>
              </div>

              <div className="space-y-6 flex-1 overflow-y-auto">
                 {/* Stress Slider */}
                 <div>
                    <div className="flex justify-between items-center mb-2">
                       <label className="text-slate-700 font-medium flex items-center gap-2"><BarChart size={18}/> Current Stress Level</label>
                       <span className="bg-teal-100 text-teal-800 px-2 py-1 rounded-md text-sm font-bold">{formData.stressLevel}/10</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="10" 
                      value={formData.stressLevel}
                      onChange={(e) => updateField('stressLevel', parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                       <span>Zen Master</span>
                       <span>Overwhelmed</span>
                    </div>
                 </div>

                 {/* Primary Challenge */}
                 <div>
                    <label className="block text-slate-700 font-medium mb-2">What is your biggest specific obstacle?</label>
                    <textarea 
                       value={formData.primaryChallenge || ''}
                       onChange={(e) => updateField('primaryChallenge', e.target.value)}
                       placeholder={
                          formData.focusArea === FocusArea.PROCRASTINATION ? "e.g., I get distracted by social media when I start working." :
                          formData.focusArea === FocusArea.SLEEP ? "e.g., I can't turn my brain off at night." :
                          "e.g., I lose motivation after 2 days."
                       }
                       className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none h-24 resize-none"
                    />
                 </div>
              </div>

              <div className="mt-8 flex justify-between pt-4 border-t border-slate-100">
                <button onClick={handleBack} className="text-slate-500 font-medium hover:text-slate-800 px-4">Back</button>
                <button 
                  onClick={handleNext}
                  disabled={!formData.primaryChallenge}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition disabled:opacity-50"
                >
                  Next <ArrowRight size={20} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Goals & Motivation */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex-1 flex flex-col">
               <div className="mb-6">
                <span className="text-teal-600 font-bold tracking-wider text-xs uppercase mb-2 block">Final Step</span>
                <h2 className="text-3xl font-serif font-bold text-slate-900">Define your North Star.</h2>
              </div>

              <div className="space-y-6 flex-1 overflow-y-auto">
                 <div>
                    <label className="block text-slate-700 font-medium mb-2 flex items-center gap-2"><Target size={18}/> Specific Goal</label>
                    <input 
                       type="text"
                       value={formData.specificGoal || ''}
                       onChange={(e) => updateField('specificGoal', e.target.value)}
                       placeholder="e.g., Finish my portfolio website by Friday"
                       className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                 </div>
                 
                 <div>
                    <label className="block text-slate-700 font-medium mb-2">Why is this important to you?</label>
                    <p className="text-xs text-slate-400 mb-2">This will be used to generate your motivation.</p>
                    <input 
                       type="text"
                       value={formData.motivationSource || ''}
                       onChange={(e) => updateField('motivationSource', e.target.value)}
                       placeholder="e.g., I want to prove to myself I can do it."
                       className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                 </div>
              </div>

              <div className="mt-8 flex justify-between pt-4 border-t border-slate-100">
                <button onClick={handleBack} className="text-slate-500 font-medium hover:text-slate-800 px-4">Back</button>
                <button 
                  onClick={handleSubmit}
                  disabled={!formData.specificGoal || !formData.motivationSource}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition disabled:opacity-50 shadow-lg shadow-teal-200"
                >
                  Create My Plan <Check size={20} />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Onboarding;