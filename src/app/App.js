import { useState } from 'react';
import { AuthScreen } from '../features/auth';
import { DashboardScreen } from '../features/dashboard';

export default function App() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  if (!isSignedIn) {
    return <AuthScreen onAuthenticated={() => setIsSignedIn(true)} />;
  }

  return <DashboardScreen />;
}
