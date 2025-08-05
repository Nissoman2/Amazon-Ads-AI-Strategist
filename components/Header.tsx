
import React from 'react';
import { TargetIcon } from './icons/TargetIcon';
import { LinkIcon } from './icons/LinkIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

interface HeaderProps {
  isConnected: boolean;
  onConnectClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isConnected, onConnectClick }) => {
  return (
    <header className="bg-navy-900/70 backdrop-blur-sm border-b border-navy-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <TargetIcon className="w-8 h-8 text-amazon-orange" />
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Amazon Ads <span className="text-amazon-orange">AI Strategist</span>
            </h1>
          </div>
          <div>
            {isConnected ? (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-300 border border-green-500/30 rounded-lg">
                <CheckCircleIcon className="w-5 h-5" />
                <span className="font-semibold text-sm">Connected</span>
              </div>
            ) : (
              <button
                onClick={onConnectClick}
                className="flex items-center gap-2 px-4 py-2 bg-amazon-blue/80 hover:bg-amazon-blue text-white font-semibold rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
              >
                <LinkIcon className="w-5 h-5" />
                <span className="text-sm">Connect to Amazon</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};