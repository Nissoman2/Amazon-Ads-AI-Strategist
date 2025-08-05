
import React, { useState } from 'react';
import { XIcon } from './icons/XIcon';
import { LinkIcon } from './icons/LinkIcon';
import { LoadingSpinner } from './icons/LoadingSpinner';
import { ApiConfig } from '../types';

interface ConnectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConnect: (config: ApiConfig) => void;
}

export const ConnectModal: React.FC<ConnectModalProps> = ({ isOpen, onClose, onConnect }) => {
    const [clientId, setClientId] = useState('');
    const [accessToken, setAccessToken] = useState('');
    const [profileId, setProfileId] = useState('');
    const [isConnecting, setIsConnecting] = useState(false);
    const [error, setError] = useState('');

    const handleConnect = (e: React.FormEvent) => {
        e.preventDefault();
        if (!clientId || !accessToken || !profileId) {
            setError('Please fill out all fields.');
            return;
        }
        setError('');
        setIsConnecting(true);
        
        // In a real app, you might verify the credentials here before connecting.
        // For this demo, we'll connect immediately.
        setTimeout(() => {
            onConnect({ clientId, accessToken, profileId });
            setIsConnecting(false);
        }, 500);
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" 
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="connect-modal-title"
        >
            <div className="bg-navy-900 border border-navy-700 rounded-2xl shadow-2xl w-full max-w-md transform transition-all" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between p-5 border-b border-navy-800">
                    <h2 id="connect-modal-title" className="text-xl font-bold text-white flex items-center gap-2">
                        <LinkIcon className="w-6 h-6 text-amazon-blue" />
                        Connect to Amazon Ads
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors" aria-label="Close modal">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleConnect} className="p-6 space-y-4">
                     <div>
                        <label htmlFor="clientId" className="block text-sm font-medium text-gray-300 mb-2">
                            Client ID
                        </label>
                        <input
                            type="text"
                            id="clientId"
                            value={clientId}
                            onChange={(e) => setClientId(e.target.value)}
                            placeholder="amzn1.application-oa2-client.xxxx"
                            className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amazon-blue transition-colors"
                        />
                    </div>
                     <div>
                        <label htmlFor="accessToken" className="block text-sm font-medium text-gray-300 mb-2">
                           Access Token
                        </label>
                        <input
                            type="password"
                            id="accessToken"
                            value={accessToken}
                            onChange={(e) => setAccessToken(e.target.value)}
                            placeholder="Atza|IwEBxxxxxxxx"
                            className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amazon-blue transition-colors"
                        />
                    </div>
                     <div>
                        <label htmlFor="profileId" className="block text-sm font-medium text-gray-300 mb-2">
                            Profile ID
                        </label>
                        <input
                            type="text"
                            id="profileId"
                            value={profileId}
                            onChange={(e) => setProfileId(e.target.value)}
                            placeholder="1234567890123456"
                            className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amazon-blue transition-colors"
                        />
                    </div>
                    <div className="text-xs text-gray-500 pt-2">
                        <p>Credentials are held in memory and not stored. For production use, a secure backend server is recommended to manage the OAuth 2.0 flow.</p>
                    </div>

                    {error && <p className="text-sm text-red-400" role="alert">{error}</p>}

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={isConnecting}
                            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-amazon-orange/90 text-navy-950 font-bold rounded-lg shadow-md hover:bg-amazon-orange transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
                        >
                            {isConnecting ? (
                                <>
                                    <LoadingSpinner className="w-5 h-5" />
                                    Connecting...
                                </>
                            ) : (
                                'Connect Securely'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};