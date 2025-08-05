
import type { Campaign, DailyMetric } from '../types';

const initialCampaigns: Campaign[] = [
  { id: 'c1', name: 'SP - Bestseller - Exact Match', status: 'enabled', impressions: 150234, clicks: 1230, spend: 1845.50, sales: 7382.00, acos: 0.25 },
  { id: 'c2', name: 'SP - High-Volume Keywords - Broad', status: 'enabled', impressions: 450112, clicks: 2105, spend: 3157.50, sales: 8770.83, acos: 0.36 },
  { id: 'c3', name: 'SB - Brand Defense', status: 'enabled', impressions: 80567, clicks: 980, spend: 980.00, sales: 5157.89, acos: 0.19 },
  { id: 'c4', name: 'SD - Retargeting - Past Purchasers', status: 'paused', impressions: 45000, clicks: 450, spend: 675.00, sales: 2700.00, acos: 0.25 },
  { id: 'c5', name: 'SP - Long-Tail Keywords - Phrase', status: 'enabled', impressions: 210890, clicks: 1500, spend: 1500.00, sales: 6000.00, acos: 0.25 },
  { id: 'c6', name: 'SP - Competitor Targeting', status: 'enabled', impressions: 320456, clicks: 1600, spend: 4800.00, sales: 9600.00, acos: 0.50 },
  { id: 'c7', name: 'SB - Video Ads - New Launch', status: 'archived', impressions: 500000, clicks: 2000, spend: 6000.00, sales: 15000.00, acos: 0.40 },
];

const initialDailyMetrics: DailyMetric[] = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        impressions: 40000 + Math.sin(i / 3) * 10000 + Math.random() * 5000,
        clicks: 1500 + Math.cos(i / 5) * 500 + Math.random() * 200,
        spend: 180 + Math.sin(i / 4) * 50 + Math.random() * 25,
    };
});

export const getInitialData = (): { campaigns: Campaign[]; dailyMetrics: DailyMetric[] } => ({
    campaigns: initialCampaigns,
    dailyMetrics: initialDailyMetrics,
});