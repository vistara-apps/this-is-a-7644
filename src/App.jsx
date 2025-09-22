import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppShell from './components/AppShell';
import HomePage from './pages/HomePage';
import TeaFlightsPage from './pages/TeaFlightsPage';
import MeditationPage from './pages/MeditationPage';
import SteepcationsPage from './pages/SteepcationsPage';
import SubscriptionPage from './pages/SubscriptionPage';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <Router>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tea-flights" element={<TeaFlightsPage />} />
            <Route path="/meditation" element={<MeditationPage />} />
            <Route path="/steepcations" element={<SteepcationsPage />} />
            <Route path="/subscription" element={<SubscriptionPage />} />
          </Routes>
        </AppShell>
      </Router>
    </AppProvider>
  );
}

export default App;