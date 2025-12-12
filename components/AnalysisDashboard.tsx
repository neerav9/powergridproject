import React from 'react';
import { RiskAnalysisResult, LocationContext } from '../types';
import RiskGauge from './RiskGauge';
import { AlertTriangle, ShieldCheck, Activity, BrainCircuit, MapPin } from 'lucide-react';

interface AnalysisDashboardProps {
  analysis: RiskAnalysisResult | null;
  loading: boolean;
}

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ analysis, loading }) => {
  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12 text-slate-400 space-y-4 animate-pulse">
        <BrainCircuit size={48} className="text-indigo-500 animate-spin-slow" />
        <p className="font-mono text-sm tracking-wider">UPGEWS REASONING ENGINE ACTIVE...</p>
        <p className="text-xs">Correlating infrastructure signals...</p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="h-full flex items-center justify-center p-12 text-slate-500">
        <p>Awaiting Simulation Data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Top Row: Gauge & Primary Stat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RiskGauge risk={analysis.risk_percent} status={analysis.status} />
        
        <div className="flex flex-col justify-between space-y-4">
          <div className="bg-cyber-panel border border-cyber-border p-5 rounded-xl shadow-lg flex-1">
             <div className="flex items-center space-x-2 mb-2">
                <Activity size={16} className="text-indigo-400" />
                <h4 className="text-slate-400 text-xs font-mono uppercase tracking-widest">Predicted Time Window</h4>
             </div>
             <p className="text-2xl font-bold text-white">{analysis.time_window}</p>
          </div>

          <div className="bg-cyber-panel border border-cyber-border p-5 rounded-xl shadow-lg flex-1">
             <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle size={16} className="text-orange-400" />
                <h4 className="text-slate-400 text-xs font-mono uppercase tracking-widest">Primary Cause</h4>
             </div>
             <p className="text-sm font-medium text-white leading-relaxed">{analysis.primary_cause}</p>
          </div>
        </div>
      </div>

      {/* Causal Chain */}
      <div className="bg-cyber-panel border border-cyber-border rounded-xl shadow-lg p-6">
        <h4 className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-4 flex items-center">
          <BrainCircuit size={14} className="mr-2" /> AI Causal Chain
        </h4>
        <div className="relative">
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-slate-700"></div>
          <div className="space-y-4">
            {analysis.causal_chain.map((step, idx) => (
              <div key={idx} className="relative flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-900 border-2 border-indigo-500 z-10 flex items-center justify-center text-[10px] font-bold text-indigo-400">
                  {idx + 1}
                </div>
                <div className="bg-slate-800/50 p-3 rounded-md w-full border border-slate-700/50">
                  <p className="text-sm text-slate-200">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recommended Actions */}
        <div className="bg-cyber-panel border border-green-900/30 p-6 rounded-xl shadow-lg">
          <h4 className="text-green-400 text-xs font-mono uppercase tracking-widest mb-4 flex items-center">
            <ShieldCheck size={14} className="mr-2" /> Recommended Actions
          </h4>
          <ul className="space-y-3">
            {analysis.recommended_actions.map((action, idx) => (
              <li key={idx} className="flex items-start text-sm text-slate-300">
                <span className="mr-2 text-green-500">▹</span>
                {action}
              </li>
            ))}
          </ul>
        </div>

        {/* Competing Hypotheses */}
        <div className="bg-cyber-panel border border-slate-700 p-6 rounded-xl shadow-lg opacity-80">
          <h4 className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-4">
             Competing Hypotheses (Confidence &lt; 20%)
          </h4>
          <ul className="space-y-3">
            {analysis.alternate_causes.map((alt, idx) => (
              <li key={idx} className="text-sm text-slate-500 italic border-l-2 border-slate-600 pl-3">
                "{alt}"
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  );
};

export default AnalysisDashboard;