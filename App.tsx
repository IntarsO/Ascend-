import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import { UserState, FocusArea } from './types';

function App() {
  const [user, setUser] = useState<UserState | null>(null);
  
  // In a real app, this would involve auth tokens and backend verification
  // For this demo, we simulate a login flow
  const handleGetStarted = () => {
    // Determine a random initial focus based on common user needs or default to Procrastination
    // In a real flow, this would be a selection screen
    const demoUser: UserState = {
      hasAccess: true,
      name: "Alex Johnson",
      focusArea: FocusArea.PROCRASTINATION
    };
    setUser(demoUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleUpdateFocusArea = (newFocusArea: FocusArea) => {
    if (user) {
      setUser({ ...user, focusArea: newFocusArea });
    }
  };

  return (
    <div className="min-h-screen">
      {!user ? (
        <LandingPage onGetStarted={handleGetStarted} />
      ) : (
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