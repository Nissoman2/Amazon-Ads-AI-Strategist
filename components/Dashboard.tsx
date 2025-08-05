
import React, { useState, useEffect, useCallback } from 'react';
import type { Campaign, DailyMetric, Recommendation, ApiConfig, ChatSession, ChatMessage } from '../types';
import { getInitialData } from '../services/mockAdsService';
import { fetchCampaignData } from '../services/amazonAdsService';
import { getInitialRecommendations, createChat } from '../services/geminiService';
import { PerformanceChart } from './PerformanceChart';
import { CampaignsTable } from './CampaignsTable';
import { Recommendations } from './Recommendations';
import { SparkleIcon } from './icons/SparkleIcon';
import { LoadingSpinner } from './icons/LoadingSpinner';

interface DashboardProps {
  isConnected: boolean;
  apiConfig: ApiConfig | null;
}

export const Dashboard: React.FC<DashboardProps> = ({ isConnected, apiConfig }) => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [dailyMetrics, setDailyMetrics] = useState<DailyMetric[]>([]);
  const [chatSession, setChatSession] = useState<ChatSession | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isReplying, setIsReplying] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isDataLoading, setIsDataLoading] = useState<boolean>(true);

  const loadData = useCallback(async () => {
    setIsDataLoading(true);
    setError(null);
    setChatSession(null);
    try {
      let data;
      if (isConnected && apiConfig) {
        data = await fetchCampaignData(apiConfig);
      } else {
        data = getInitialData();
      }
      setCampaigns(data.campaigns);
      setDailyMetrics(data.dailyMetrics);
    } catch (err) {
      console.error("Error loading ad data:", err);
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(`Failed to load advertising data. ${errorMessage}`);
    } finally {
      setIsDataLoading(false);
    }
  }, [isConnected, apiConfig]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAnalyze = useCallback(async () => {
    if (campaigns.length === 0) {
      setError("No campaign data to analyze.");
      return;
    }
    setIsAnalyzing(true);
    setError(null);
    setChatSession(null);

    try {
      const dataToAnalyze = { campaigns, dailyMetrics };
      const recommendations: Recommendation[] = await getInitialRecommendations(dataToAnalyze);
      
      const chat = createChat();
      // The first "message" is a container for the recommendations and won't be displayed in the chat.
      const initialMessage: ChatMessage = { role: 'model', content: '', recommendations };
      setChatSession({ chat, history: [initialMessage] });

    } catch (err) {
      console.error("Error getting recommendations:", err);
      setError("Failed to get recommendations from AI. Please check your API key and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  }, [campaigns, dailyMetrics]);

  const handleSendMessage = useCallback(async (message: string) => {
    if (!chatSession || isReplying) return;

    setIsReplying(true);
    
    // Immediately update UI with user message and a model placeholder
    const currentHistory = chatSession.history;
    const updatedHistory: ChatMessage[] = [
        ...currentHistory,
        { role: 'user', content: message },
        { role: 'model', content: '' }, // Placeholder for the streaming response
    ];
    setChatSession({ ...chatSession, history: updatedHistory });

    try {
        const stream = await chatSession.chat.sendMessageStream({ message });
        
        let fullResponse = "";
        for await (const chunk of stream) {
            fullResponse += chunk.text;
            // Update the last message (the placeholder) in the history with the new chunk
            setChatSession(prev => {
                if (!prev) return null;
                const newHistory = [...prev.history];
                newHistory[newHistory.length - 1] = { role: 'model', content: fullResponse };
                return {...prev, history: newHistory};
            });
        }
    } catch(err) {
        console.error("Error sending message:", err);
        const errorMessage = 'Sorry, I encountered an error. Please try again.';
        // Replace the placeholder with an error message using the latest state
        setChatSession(prev => {
            if (!prev) return null;
            const errorHistory = [...prev.history];
            errorHistory[errorHistory.length - 1] = { role: 'model', content: errorMessage };
            return { ...prev, history: errorHistory };
        });
    } finally {
        setIsReplying(false);
    }
  }, [chatSession, isReplying]);

  if (isDataLoading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-200px)]">
        <div className="text-center">
          <LoadingSpinner className="w-12 h-12 mx-auto text-amazon-orange" />
          <p className="mt-4 text-lg">Loading Ad Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white mb-4">Performance Overview (Last 30 Days)</h2>
        <div className="bg-navy-900/50 p-6 rounded-xl shadow-lg border border-navy-700">
          <PerformanceChart data={dailyMetrics} />
        </div>
      </div>

      <div>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-4">
            <h2 className="text-2xl font-bold text-white">Campaign Details</h2>
             <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || isReplying}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-amazon-orange/90 text-navy-950 font-bold rounded-lg shadow-md hover:bg-amazon-orange transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105"
            >
                <SparkleIcon className="w-5 h-5" />
                {isAnalyzing ? 'Analyzing...' : 'Get AI Recommendations'}
            </button>
        </div>
        <div className="bg-navy-900/50 rounded-xl shadow-lg border border-navy-700 overflow-hidden">
          <CampaignsTable campaigns={campaigns} />
        </div>
      </div>
      
      {error && <div className="text-center text-red-400 p-4 bg-red-900/50 rounded-lg">{error}</div>}
      
      <Recommendations 
        session={chatSession} 
        isAnalyzing={isAnalyzing} 
        isReplying={isReplying}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};