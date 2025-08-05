
import React, { useState, useCallback } from 'react';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ConnectModal } from './components/ConnectModal';
import type { ApiConfig } from './types';

const App: React.FC = () => {
  const [apiConfig, setApiConfig] = useState<ApiConfig | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConnect = useCallback((config: ApiConfig) => {
    setApiConfig(config);
    setIsModalOpen(false);
  }, []);
  
  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const isConnected = !!apiConfig;

  return (
    <div className="min-h-screen bg-navy-950 text-gray-200 font-sans">
      <Header isConnected={isConnected} onConnectClick={openModal} />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <Dashboard isConnected={isConnected} apiConfig={apiConfig} />
      </main>
      <Footer />
      <ConnectModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        onConnect={handleConnect}
      />
    </div>
  );
};

export default App;