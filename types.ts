
import type { Chat } from '@google/genai';

export interface Campaign {
  id: string;
  name: string;
  status: 'enabled' | 'paused' | 'archived';
  impressions: number;
  clicks: number;
  spend: number;
  sales: number;
  acos: number; // Advertising Cost of Sales (spend / sales) * 100
}

export interface DailyMetric {
  date: string;
  impressions: number;
  clicks: number;
  spend: number;
}

export interface Recommendation {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface ApiConfig {
    clientId: string;
    accessToken: string;
    profileId: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  recommendations?: Recommendation[];
}

export interface ChatSession {
  chat: Chat;
  history: ChatMessage[];
}