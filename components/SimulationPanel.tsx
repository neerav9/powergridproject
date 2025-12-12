import React, { useState } from 'react';
import { GridSystemInput, HeatwaveLevel, EmergencyCallVolume } from '../types';
import { NEWS_HEADLINES } from '../constants';
import { Plus, X, Lock, Radio } from 'lucide-react';

interface SimulationPanelProps {
  input: GridSystemInput;
  onChange: (newInput: GridSystemInput) => void;
  isReadOnly?: boolean;
  isWeatherReadOnly?: boolean;
}

const SimulationPanel: React.FC<SimulationPanelProps> = ({ 
  input, 
  onChange, 
  isReadOnly = false,
  isWeatherReadOnly = false 
}) => {
  const [customEvent, setCustomEvent] = useState("");

  const updateWeather = (key: keyof GridSystemInput['weather'], value: any) => {
    if (isWeatherReadOnly) return;
    onChange({ ...input, weather: { ...input.weather, [key]: value } });
  };

  const updatePower = (key: keyof GridSystemInput['power_demand'], value: any) => {
    onChange({ ...input, power_demand: { ...input.power_demand, [key]: Number(value) } });
  };

  const updateSocial = (key: keyof GridSystemInput['social_stress'], value: any) => {
    onChange({ ...input, social_stress: { ...input.social_stress, [key]: value } });
  };

  const toggleNews = (headline: string) => {
    const current = input.infrastructure_news;
    const exists = current.includes(headline);
    let next;
    if (exists) {
      next = current.filter(h => h !== headline);
    } else {
      next = [...current, headline];
    }
    onChange({ ...input, infrastructure_news: next });
  };

  const addCustomEvent = () => {
    if (!customEvent.trim()) return;
    if (input.infrastructure_news.includes(customEvent.trim())) return;
    
    const next = [...input.infrastructure_news, customEvent.trim()];
    onChange({ ...input, infrastructure_news: next });
    setCustomEvent("");
  };

  const removeCustomEvent = (event: string) => {
    const next = input.infrastructure_news.filter(h => h !== event);
    onChange({ ...input, infrastructure_news: next });
  };

  const customEvents = input.infrastructure_news.filter(item => !NEWS_HEADLINES.includes(item));

  return (
    <div className={`grid grid-cols-1 gap-6 p-4 ${isReadOnly ? 'opacity-80 pointer-events-none' : ''}`}>
      
      {/* Weather Module */}
      <div className={`space-y-4 border-l-2 pl-4 transition-colors ${isWeatherReadOnly ? 'border-cyan-500 bg-cyan-900/10 py-2 rounded-r-lg' : 'border-blue-500'}`}>
        <div className="flex justify-between items-center">
          <h4 className={`${isWeatherReadOnly ? 'text-cyan-400' : 'text-blue-400'} font-mono text-xs uppercase tracking-widest flex items-center`}>
            {isWeatherReadOnly && <Radio size={12} className="mr-2 animate-pulse" />}
            Environmental Telemetry
            {isWeatherReadOnly && <span className="ml-2 text-[10px] bg-cyan-900 text-cyan-200 px-1.5 py-0.5 rounded border border-cyan-700">LIVE API</span>}
          </h4>
          {isWeatherReadOnly && <Lock size={12} className="text-cyan-600" />}
        </div>
        
        <div className={isWeatherReadOnly ? 'opacity-90' : ''}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-300">Temperature</span>
            <span className={`font-mono ${isWeatherReadOnly ? 'text-cyan-300 font-bold' : 'text-blue-300'}`}>{input.weather.temperature_celsius}°C</span>
          </div>
          <input 
            type="range" min="0" max="50" 
            value={input.weather.temperature_celsius}
            onChange={(e) => updateWeather('temperature_celsius', Number(e.target.value))}
            disabled={isWeatherReadOnly}
            className={`w-full h-2 rounded-lg appearance-none cursor-pointer ${
              isWeatherReadOnly ? 'bg-slate-700 accent-cyan-500 cursor-not-allowed' : 'bg-slate-700 accent-blue-500'
            }`}
          />
        </div>

        <div className={isWeatherReadOnly ? 'opacity-90' : ''}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-300">Humidity</span>
            <span className={`font-mono ${isWeatherReadOnly ? 'text-cyan-300 font-bold' : 'text-blue-300'}`}>{input.weather.humidity_percent}%</span>
          </div>
          <input 
            type="range" min="0" max="100" 
            value={input.weather.humidity_percent}
            onChange={(e) => updateWeather('humidity_percent', Number(e.target.value))}
            disabled={isWeatherReadOnly}
            className={`w-full h-2 rounded-lg appearance-none cursor-pointer ${
              isWeatherReadOnly ? 'bg-slate-700 accent-cyan-500 cursor-not-allowed' : 'bg-slate-700 accent-blue-500'
            }`}
          />
        </div>

        <div>
           <label className="block text-sm text-slate-300 mb-1">Heatwave Classification</label>
           <select 
              value={input.weather.heatwave_level}
              onChange={(e) => updateWeather('heatwave_level', e.target.value)}
              disabled={isWeatherReadOnly}
              className={`w-full bg-slate-800 border border-slate-600 text-slate-200 text-sm rounded-md p-2 focus:ring-blue-500 focus:border-blue-500 ${isWeatherReadOnly ? 'text-cyan-300 font-bold cursor-not-allowed' : ''}`}
           >
             {Object.values(HeatwaveLevel).map(level => (
               <option key={level} value={level}>{level}</option>
             ))}
           </select>
        </div>
      </div>

      {/* Power Module */}
      <div className="space-y-4 border-l-2 border-yellow-500 pl-4">
        <h4 className="text-yellow-400 font-mono text-xs uppercase tracking-widest">Grid Load Parameters</h4>
        
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-300">Current Load (MW)</span>
            <span className={`font-mono ${input.power_demand.current_load_mw > input.power_demand.overload_threshold_mw ? 'text-red-500 animate-pulse' : 'text-yellow-300'}`}>
              {input.power_demand.current_load_mw} / {input.power_demand.overload_threshold_mw}
            </span>
          </div>
          <input 
            type="range" min="3000" max="10000" step="100"
            value={input.power_demand.current_load_mw}
            onChange={(e) => updatePower('current_load_mw', e.target.value)}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
          />
        </div>
      </div>

      {/* Social Module */}
      <div className="space-y-4 border-l-2 border-purple-500 pl-4">
        <h4 className="text-purple-400 font-mono text-xs uppercase tracking-widest">Social Stress Signals</h4>
        
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-300">Public Complaint Intensity</span>
            <span className="font-mono text-purple-300">{(input.social_stress.complaint_intensity * 100).toFixed(0)}%</span>
          </div>
          <input 
            type="range" min="0" max="1" step="0.1"
            value={input.social_stress.complaint_intensity}
            onChange={(e) => updateSocial('complaint_intensity', Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
        </div>

        <div>
           <label className="block text-sm text-slate-300 mb-1">Emergency Call Volume</label>
           <select 
              value={input.social_stress.emergency_calls}
              onChange={(e) => updateSocial('emergency_calls', e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 text-slate-200 text-sm rounded-md p-2 focus:ring-purple-500 focus:border-purple-500"
           >
             {Object.values(EmergencyCallVolume).map(level => (
               <option key={level} value={level}>{level}</option>
             ))}
           </select>
        </div>
      </div>

       {/* News Module */}
       <div className="space-y-4 border-l-2 border-green-500 pl-4">
        <h4 className="text-green-400 font-mono text-xs uppercase tracking-widest">Infrastructure Intelligence</h4>
        
        {/* Presets List */}
        <div className="space-y-2 h-32 overflow-y-auto pr-2 custom-scrollbar">
          {NEWS_HEADLINES.map((headline, idx) => {
            const isActive = input.infrastructure_news.includes(headline);
            return (
              <div 
                key={idx}
                onClick={() => toggleNews(headline)}
                className={`p-2 text-xs rounded border cursor-pointer transition-all ${
                  isActive 
                    ? 'bg-green-900/30 border-green-500 text-green-100' 
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
              >
                {headline}
              </div>
            );
          })}
        </div>

        {/* Custom Input Section */}
        <div className="pt-3 border-t border-slate-700/50">
           <label className="block text-xs text-slate-400 mb-2 font-medium">Custom Infrastructure / Supply-Chain Events</label>
           <div className="flex gap-2">
             <input
                type="text"
                value={customEvent}
                onChange={(e) => setCustomEvent(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addCustomEvent()}
                placeholder="E.g., Unscheduled breaker trip..."
                className="flex-1 bg-slate-800 border border-slate-600 text-slate-200 text-xs rounded-md p-2 focus:ring-green-500 focus:border-green-500 placeholder-slate-600 outline-none transition-all"
             />
             <button 
               onClick={addCustomEvent}
               disabled={!customEvent.trim()}
               className="bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-3 py-1 rounded-md transition-colors flex items-center justify-center"
               title="Add Custom Event"
             >
               <Plus size={16} />
             </button>
           </div>
        </div>

        {/* Display Active Custom Events */}
        {customEvents.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
             {customEvents.map((event, idx) => (
               <div key={idx} className="flex items-center bg-green-900/20 border border-green-500/50 rounded px-2 py-1.5 text-xs text-green-200">
                 <span className="mr-2 truncate max-w-[200px]">{event}</span>
                 <button 
                   onClick={() => removeCustomEvent(event)} 
                   className="text-green-400 hover:text-green-100 transition-colors p-0.5 rounded-full hover:bg-green-900/50"
                   title="Remove Event"
                 >
                   <X size={12} />
                 </button>
               </div>
             ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default SimulationPanel;