
import React, { useState, useEffect, useRef } from 'react';
import type { Recommendation, ChatMessage, ChatSession } from '../types';
import { PRIORITY_STYLES } from '../constants';
import { LightbulbIcon } from './icons/LightbulbIcon';
import { LoadingSpinner } from './icons/LoadingSpinner';
import { SendIcon } from './icons/SendIcon';
import { TargetIcon } from './icons/TargetIcon';
import { UserIcon } from './icons/UserIcon';

const RecommendationCard: React.FC<{ rec: Recommendation }> = ({ rec }) => (
  <div className="bg-navy-900 border border-navy-700 rounded-lg p-5 transform transition-transform duration-300 hover:scale-105 hover:border-amazon-blue">
    <div className="flex items-start justify-between mb-2">
      <h4 className="text-lg font-bold text-white pr-4">{rec.title}</h4>
      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${PRIORITY_STYLES[rec.priority]}`}>
        {rec.priority}
      </span>
    </div>
    <p className="text-gray-400 text-sm leading-relaxed">{rec.description}</p>
  </div>
);

const SkeletonCard: React.FC = () => (
    <div className="bg-navy-900 border border-navy-700 rounded-lg p-5 animate-pulse">
        <div className="flex items-start justify-between mb-3">
            <div className="h-5 bg-navy-700 rounded w-3/4"></div>
            <div className="h-5 bg-navy-700 rounded w-1/6"></div>
        </div>
        <div className="h-4 bg-navy-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-navy-700 rounded w-5/6"></div>
    </div>
)

const ChatInput: React.FC<{ onSendMessage: (message: string) => void; isReplying: boolean }> = ({ onSendMessage, isReplying }) => {
  const [input, setInput] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isReplying) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="sticky bottom-0 bg-navy-950/80 backdrop-blur-sm pt-4 pb-6 -mx-8 px-8">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a follow-up question..."
                disabled={isReplying}
                className="flex-grow bg-navy-900 border border-navy-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amazon-blue transition-colors disabled:opacity-50"
                aria-label="Chat input"
            />
            <button 
                type="submit"
                disabled={isReplying || !input.trim()}
                className="p-3 bg-amazon-orange/90 text-navy-950 rounded-lg shadow-md hover:bg-amazon-orange transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
                aria-label="Send message"
            >
                {isReplying ? <LoadingSpinner className="w-6 h-6" /> : <SendIcon className="w-6 h-6" />}
            </button>
        </form>
    </div>
  )
};

const ChatBubble: React.FC<{ msg: ChatMessage }> = ({ msg }) => {
    const isModel = msg.role === 'model';

    // Model placeholder for streaming
    if (isModel && msg.content === '') {
        return (
            <div className="flex items-start gap-4 justify-start animate-fade-in">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center">
                    <TargetIcon className="w-5 h-5 text-amazon-orange" />
                </div>
                <div className="max-w-xl p-4 rounded-lg bg-navy-800 text-gray-300">
                    <LoadingSpinner className="w-5 h-5" />
                </div>
            </div>
        );
    }

    return (
        <div className={`flex items-start gap-4 animate-fade-in ${isModel ? 'justify-start' : 'justify-end'}`}>
            {isModel && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center">
                    <TargetIcon className="w-5 h-5 text-amazon-orange" />
                </div>
            )}
            <div className={`max-w-2xl p-4 rounded-xl ${isModel ? 'bg-navy-800 text-gray-300' : 'bg-amazon-blue/90 text-white'}`}>
                <div className="prose prose-sm prose-invert max-w-none prose-p:my-2" dangerouslySetInnerHTML={{ __html: msg.content.replace(/\n/g, '<br />') }} />
            </div>
            {!isModel && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-gray-300" />
                </div>
            )}
        </div>
    );
};


interface RecommendationsProps {
  session: ChatSession | null;
  isAnalyzing: boolean;
  isReplying: boolean;
  onSendMessage: (message: string) => void;
}

export const Recommendations: React.FC<RecommendationsProps> = ({ session, isAnalyzing, isReplying, onSendMessage }) => {
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to the bottom of the chat container when new messages are added
    if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [session?.history]);


  if (isAnalyzing) {
    return (
        <div className="mt-8">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <LoadingSpinner className="w-6 h-6" />
                <span>Generating AI Recommendations...</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
            </div>
        </div>
    );
  }

  if (!session) {
    return (
        <div className="text-center mt-8 py-10 border-2 border-dashed border-navy-700 rounded-xl">
             <LightbulbIcon className="mx-auto h-12 w-12 text-navy-600" />
            <h3 className="mt-2 text-lg font-medium text-white">Ready for Insights?</h3>
            <p className="mt-1 text-sm text-gray-400">Click the "Get AI Recommendations" button to analyze your campaign data.</p>
        </div>
    );
  }
  
  const initialRecommendations = session.history[0]?.recommendations || [];
  const chatHistory = session.history.slice(1);

  return (
    <div className="mt-8 space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <LightbulbIcon className="w-7 h-7 text-amazon-orange" />
            AI-Powered Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialRecommendations.map((rec, index) => (
            <RecommendationCard key={index} rec={rec} />
          ))}
        </div>
      </div>
      
      {(chatHistory.length > 0 || isReplying) && (
        <div className="space-y-6 pt-6 border-t border-navy-800" ref={chatContainerRef}>
            {chatHistory.map((msg, index) => (
                <ChatBubble key={index} msg={msg} />
            ))}
        </div>
      )}

      <ChatInput onSendMessage={onSendMessage} isReplying={isReplying} />
    </div>
  );
};