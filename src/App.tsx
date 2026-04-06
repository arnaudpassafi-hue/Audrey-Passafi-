import React, { useState } from 'react';
import Layout from './components/Layout';
import Feed from './components/Feed';
import Search from './components/Search';
import Create from './components/Create';
import Messages from './components/Messages';
import Profile from './components/Profile';
import Auth from './components/Auth';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Feed />;
      case 'search':
        return <Search />;
      case 'create':
        return <Create onPostCreated={() => setActiveTab('home')} />;
      case 'messages':
        return <Messages />;
      case 'profile':
        return <Profile />;
      default:
        return <Feed />;
    }
  };

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <AnimatePresence mode="wait">
        <div key={activeTab}>
          {renderContent()}
        </div>
      </AnimatePresence>
    </Layout>
  );
}
