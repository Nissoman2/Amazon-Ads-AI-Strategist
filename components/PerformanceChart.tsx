
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { DailyMetric } from '../types';

interface PerformanceChartProps {
  data: DailyMetric[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-navy-800/80 backdrop-blur-sm border border-navy-700 rounded-lg shadow-lg text-sm">
        <p className="label font-bold text-white">{`${label}`}</p>
        {payload.map((pld: any) => (
            <p key={pld.dataKey} style={{ color: pld.color }}>
                {`${pld.name}: ${pld.value.toLocaleString()}`}
            </p>
        ))}
      </div>
    );
  }
  return null;
};


export const PerformanceChart: React.FC<PerformanceChartProps> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 350 }}>
        <ResponsiveContainer>
            <LineChart
                data={data}
                margin={{
                    top: 5,
                    right: 20,
                    left: 30,
                    bottom: 5,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#35465c" />
                <XAxis dataKey="date" stroke="#a0bad3" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="#a0bad3" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value as number)} />
                <YAxis yAxisId="right" orientation="right" stroke="#a0bad3" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(value as number)}`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{fontSize: "14px"}} />
                <Line yAxisId="left" type="monotone" dataKey="impressions" stroke="#00A8E1" strokeWidth={2} dot={false} name="Impressions" />
                <Line yAxisId="left" type="monotone" dataKey="clicks" stroke="#90ee90" strokeWidth={2} dot={false} name="Clicks"/>
                <Line yAxisId="right" type="monotone" dataKey="spend" stroke="#FF9900" strokeWidth={2} dot={false} name="Spend" />
            </LineChart>
        </ResponsiveContainer>
    </div>
  );
};