import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import Onboarding from './components/Onboarding';
import { UserState, FocusArea, UserProfile } from './types';

type AppState = 'LANDING' | 'ONBOARDING' | 'DASHBOARD';

function App() {
  const [appState, setAppState] = useState<AppState>('LANDING');
  const [user, setUser] = useState<UserState | null>(null);
  
  const handleStartOnboarding = () => {
    setAppState('ONBOARDING');
  };

  const handleCompleteOnboarding = (profile: UserProfile) => {
    setUser({
      hasAccess: true,
      profile: profile
    });
    setAppState('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    setAppState('LANDING');
  };

  const handleUpdateFocusArea = (newFocusArea: FocusArea) => {
    if (user) {
      // Update the nested profile object
      setUser({
        ...user,
        profile: {
          ...user.profile,
          focusArea: newFocusArea
        }
      });
    }
  };

  return (
    <div className="min-h-screen">
      {appState === 'LANDING' && (
        <LandingPage onGetStarted={handleStartOnboarding} />
      )}
      
      {appState === 'ONBOARDING' && (
        <Onboarding onComplete={handleCompleteOnboarding} />
      )}

      {appState === 'DASHBOARD' && user && (
        <Dashboard 
          user={user} 
          onLogout={handleLogout} 
          onUpdateFocusArea={handleUpdateFocusArea}
        />
      )}
    </div>
  );
}

export default App;