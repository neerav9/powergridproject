import React from 'react';
import { GridStatus } from '../types';

interface RiskGaugeProps {
  risk: number;
  status: GridStatus;
}

const RiskGauge: React.FC<RiskGaugeProps> = ({ risk, status }) => {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (risk / 100) * circumference;

  let color = '#10b981'; // Stable
  if (status === GridStatus.Warning) color = '#f59e0b';
  if (status === GridStatus.Critical) color = '#ef4444';
  if (status === GridStatus.Failure) color = '#b91c1c'; // Dark Red

  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-cyber-panel border border-cyber-border rounded-xl shadow-lg">
      <h3 className="text-gray-400 text-sm font-mono tracking-wider mb-4 uppercase">Grid Failure Probability</h3>
      
      <div className="relative w-48 h-48">
        {/* Background Circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="#334155"
            strokeWidth="12"
            fill="transparent"
          />
          {/* Progress Circle */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke={color}
            strokeWidth="12"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        
        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold font-mono ${status === 'Critical' || status === 'Failure' ? 'animate-pulse' : ''}`} style={{ color }}>
            {risk}%
          </span>
          <span className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{status}</span>
        </div>
      </div>
    </div>
  );
};

export default RiskGauge;