import React from 'react';
import { Check, ArrowRight, Star, Moon, Brain, Utensils, Zap, ShieldCheck, Github, Microscope, Activity, Puzzle, Layers } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Hero Section */}
      <header className="bg-teal-900 text-white pt-20 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://picsum.photos/1200/800?grayscale')] bg-cover bg-center" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-teal-700 text-teal-100 text-sm font-semibold mb-6">
            100% Free & Open Source
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Take your life to the <span className="text-teal-300">next level</span> together.
          </h1>
          <p className="text-xl text-teal-100 mb-10 max-w-2xl mx-auto">
            Stop putting off tasks, master your emotions, and wake up energized. A community-driven system built on behavioral psychology.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
                onClick={onGetStarted}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transform transition hover:scale-105 flex items-center justify-center gap-2"
            >
                Start Your Journey Now <ArrowRight size={20} />
            </button>
            <a 
                href="https://github.com/IntarsO/Ascend-"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-teal-800 hover:bg-teal-700 text-white font-bold py-4 px-8 rounded-full shadow-lg transform transition hover:scale-105 flex items-center justify-center gap-2"
            >
                <Github size={20} /> View on GitHub
            </a>
          </div>
          <p className="mt-4 text-sm text-teal-200 opacity-80">Join thousands of contributors improving themselves daily</p>
        </div>
      </header>

      {/* Science & Methodology Section (New) */}
      <section className="py-20 px-6 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-teal-600 font-bold uppercase tracking-wider text-sm">Our Methodology</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-6">Real science. Real habits. Real change.</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              We combine behavioral psychology, neuroscience, and habit science to create tools that work with your brain, not against it. Our approach is grounded in proven methods like CBT, executive function research, and dopamine regulation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-teal-200 transition-colors">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                <Brain size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">CBT & Reframing</h3>
              <p className="text-sm text-slate-600">
                Based on Cognitive Behavioral Therapy. We help you catch negative thought spirals ("I can't do this") and reframe them into neutral, actionable steps.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-teal-200 transition-colors">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center text-purple-600 mb-4">
                <Puzzle size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">Executive Function</h3>
              <p className="text-sm text-slate-600">
                Designed for ADHD and busy minds. We externalize working memory and break big goals into micro-steps to lower the activation energy needed to start.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-teal-200 transition-colors">
              <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center text-yellow-600 mb-4">
                <Activity size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">Dopamine Regulation</h3>
              <p className="text-sm text-slate-600">
                Leveraging neuroscience to create "small wins." We gamify the process to trigger motivation chemicals *during* the work, not just after.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-teal-200 transition-colors">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center text-green-600 mb-4">
                <Layers size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">Habit Stacking</h3>
              <p className="text-sm text-slate-600">
                Inspired by *Atomic Habits*. We use implementation intentions and environmental design to make good habits the path of least resistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Procrastination Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Let’s face it... Procrastination is not laziness.</h2>
            <p className="text-lg text-slate-600 mb-6">
              It is the act of delaying tasks or decisions often due to emotional regulation failure. Beating it requires self-awareness.
            </p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="bg-teal-100 p-2 rounded-lg h-min text-teal-700"><Microscope size={20} /></div>
                <div>
                  <h3 className="font-semibold text-slate-800">Understand Root Causes</h3>
                  <p className="text-sm text-slate-600">Is it fear of failure? Overwhelm? Identify the trigger.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="bg-teal-100 p-2 rounded-lg h-min text-teal-700"><Check size={20} /></div>
                <div>
                  <h3 className="font-semibold text-slate-800">The Two-Minute Rule</h3>
                  <p className="text-sm text-slate-600">If it takes less than 2 minutes, do it immediately to reduce cognitive load.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="bg-teal-100 p-2 rounded-lg h-min text-teal-700"><Zap size={20} /></div>
                <div>
                  <h3 className="font-semibold text-slate-800">Pomodoro Technique</h3>
                  <p className="text-sm text-slate-600">25 minutes intense work, 5 minutes break. Maintain concentration.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <img src="https://picsum.photos/600/600" alt="Productivity" className="rounded-2xl shadow-2xl" />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs">
              <p className="font-serif italic text-slate-700">"Visualize success. Envision the completion of your tasks to provide motivation."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Eating Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Unlock greater productivity by conquering emotional eating</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Emotional eating sabotages progress via overconsumption, guilt, and stress. Being fully present helps reduce anxiety levels.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition">
              <div className="text-orange-500 mb-4"><Utensils size={32} /></div>
              <h3 className="text-xl font-bold mb-3">Mindful Eating</h3>
              <p className="text-slate-600">Practices to enhance your awareness of hunger, fullness, and satisfaction.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition">
              <div className="text-orange-500 mb-4"><ShieldCheck size={32} /></div>
              <h3 className="text-xl font-bold mb-3">Trigger Recognition</h3>
              <p className="text-slate-600">Avoid emotional eating in response to anxiety by identifying your unique triggers.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition">
              <div className="text-orange-500 mb-4"><Star size={32} /></div>
              <h3 className="text-xl font-bold mb-3">Portion Control</h3>
              <p className="text-slate-600">Tips to help you enjoy food in moderation without feeling deprived.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sleep Section */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto flex flex-col-reverse md:flex-row gap-16 items-center">
           <div className="flex-1">
             <img src="https://picsum.photos/600/400?grayscale" alt="Sleep" className="rounded-2xl shadow-2xl opacity-80" />
           </div>
           <div className="flex-1">
             <div className="flex items-center gap-2 text-purple-300 mb-4">
               <Moon size={24} />
               <span className="font-semibold uppercase tracking-wider">The Science of Sleep</span>
             </div>
             <h2 className="text-3xl font-bold mb-6">Discover secrets to a restful sleep</h2>
             <p className="text-slate-300 mb-8">
               Lack of healthy sleep habits leads to decreased energy and procrastination. Healthy sleep enhances focus, memory, and decision-making abilities.
             </p>
             <ul className="space-y-4">
               <li className="flex items-center gap-3">
                 <div className="h-2 w-2 bg-purple-400 rounded-full"></div>
                 <span>Tips for a personalized bedtime routine</span>
               </li>
               <li className="flex items-center gap-3">
                 <div className="h-2 w-2 bg-purple-400 rounded-full"></div>
                 <span>Manage stress & anxiety before bed</span>
               </li>
               <li className="flex items-center gap-3">
                 <div className="h-2 w-2 bg-purple-400 rounded-full"></div>
                 <span>Morning freshness every day</span>
               </li>
             </ul>
           </div>
        </div>
      </section>

      {/* Replaced Pricing / CTA */}
      <section className="py-24 px-6 bg-teal-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Built by the community, for the community</h2>
          <p className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto">
            Ascend is completely open source. Access all features, daily plans, and resources without any paywall. Contribute code, suggest features, or just improve yourself.
          </p>
          
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl max-w-3xl mx-auto border border-slate-200">
             <h3 className="text-2xl font-bold mb-8">Everything Included Forever</h3>
             
             <div className="grid md:grid-cols-2 gap-6 text-left mb-10">
                <div className="flex items-center gap-3"><Check size={20} className="text-green-500 flex-shrink-0" /> <span className="text-slate-700">Daily AI-Personalized Plans</span></div>
                <div className="flex items-center gap-3"><Check size={20} className="text-green-500 flex-shrink-0" /> <span className="text-slate-700">Mindful Eating Guides</span></div>
                <div className="flex items-center gap-3"><Check size={20} className="text-green-500 flex-shrink-0" /> <span className="text-slate-700">Skills Development Workbooks</span></div>
                <div className="flex items-center gap-3"><Check size={20} className="text-green-500 flex-shrink-0" /> <span className="text-slate-700">Sleep Science Resources</span></div>
                <div className="flex items-center gap-3"><Check size={20} className="text-green-500 flex-shrink-0" /> <span className="text-slate-700">Progress Tracking Dashboard</span></div>
                <div className="flex items-center gap-3"><Check size={20} className="text-green-500 flex-shrink-0" /> <span className="text-slate-700">Community Support</span></div>
             </div>

            <button 
              onClick={onGetStarted}
              className="w-full md:w-auto px-12 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition shadow-lg"
            >
              Get Started for Free
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12 px-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Ascend Open Source Project. Licensed under MIT.</p>
        <p className="mt-2">Empowering everyone to achieve their full potential.</p>
      </footer>
    </div>
  );
};

export default LandingPage;