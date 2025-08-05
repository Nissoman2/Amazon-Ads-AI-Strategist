
import React from 'react';
import type { Campaign } from '../types';

interface CampaignsTableProps {
  campaigns: Campaign[];
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

const AcosBadge: React.FC<{ acos: number }> = ({ acos }) => {
    const acosPercentage = (acos * 100).toFixed(2);
    let colorClass = 'bg-yellow-500/20 text-yellow-300';
    if (acos <= 0.25) {
        colorClass = 'bg-green-500/20 text-green-300';
    } else if (acos > 0.40) {
        colorClass = 'bg-red-500/20 text-red-300';
    }

    return <span className={`px-2 py-1 text-xs font-medium rounded-full ${colorClass}`}>{acosPercentage}%</span>;
};

export const CampaignsTable: React.FC<CampaignsTableProps> = ({ campaigns }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-gray-300">
        <thead className="text-xs text-gray-400 uppercase bg-navy-800/50">
          <tr>
            <th scope="col" className="px-6 py-3">Campaign Name</th>
            <th scope="col" className="px-6 py-3 text-right">Impressions</th>
            <th scope="col" className="px-6 py-3 text-right">Clicks</th>
            <th scope="col" className="px-6 py-3 text-right">Spend</th>
            <th scope="col" className="px-6 py-3 text-right">Sales</th>
            <th scope="col" className="px-6 py-3 text-center">ACoS</th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => (
            <tr key={campaign.id} className="border-b border-navy-800 hover:bg-navy-800/60 transition-colors duration-200">
              <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">
                {campaign.name}
              </th>
              <td className="px-6 py-4 text-right">{campaign.impressions.toLocaleString()}</td>
              <td className="px-6 py-4 text-right">{campaign.clicks.toLocaleString()}</td>
              <td className="px-6 py-4 text-right">{formatCurrency(campaign.spend)}</td>
              <td className="px-6 py-4 text-right">{formatCurrency(campaign.sales)}</td>
              <td className="px-6 py-4 text-center">
                <AcosBadge acos={campaign.acos} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};