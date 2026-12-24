import React, { useState } from 'react';
import { ERPProvider, useERP } from './context/ERPContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Pisteurs from './components/Pisteurs';
import Farmers from './components/Farmers';
import Shipments from './components/Shipments';
import Expenses from './components/Expenses';
import SeasonSummary from './components/SeasonSummary';
import CloudSettingsModal from './components/CloudSettingsModal';
import AIChatWidget from './components/AIChatWidget';
import LoginScreen from './components/LoginScreen';

function AppContent() {
  const { isAuthenticated } = useERP();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'pisteurs':
        return <Pisteurs />;
      case 'farmers':
        return <Farmers />;
      case 'shipments':
        return <Shipments />;
      case 'expenses':
        return <Expenses />;
      case 'summary':
        return <SeasonSummary />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <Layout activeTab={activeTab} onSelectTab={setActiveTab}>
        {renderActiveModule()}
      </Layout>
      <CloudSettingsModal />
      <AIChatWidget />
    </>
  );
}

export default function App() {
  return (
    <ERPProvider>
      <AppContent />
    </ERPProvider>
  );
}
