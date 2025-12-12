import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GridSystemInput, RiskAnalysisResult } from './types';
import { DEFAULT_INPUT, SCENARIO_INDIA_BLACKOUT_2012, INDIAN_STATES, INDIA_GEO_DATA } from './constants';
import { analyzeGridRisk } from './services/geminiService';
import { fetchRealtimeWeather } from './services/weatherService';
import SimulationPanel from './components/SimulationPanel';
import AnalysisDashboard from './components/AnalysisDashboard';
import { Play, History, RotateCcw, Zap, Terminal, Radio, MapPin, ChevronRight, Loader2, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<'live' | 'replay' | 'realtime'>('live');
  const [inputData, setInputData] = useState<GridSystemInput>(DEFAULT_INPUT);
  const [analysis, setAnalysis] = useState<RiskAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Real-Time Mode & Geographic State
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedZone, setSelectedZone] = useState<string>("");
  const [cityList, setCityList] = useState<string[]>([]);
  const [zoneList, setZoneList] = useState<string[]>([]);
  const [areaList, setAreaList] = useState<string[]>([]);
  
  const [lastWeatherUpdate, setLastWeatherUpdate] = useState<Date | null>(null);
  const weatherIntervalRef = useRef<number | null>(null);

  // Replay State
  const [replayIndex, setReplayIndex] = useState<number>(0);
  const timeline = SCENARIO_INDIA_BLACKOUT_2012.timeline;

  // Debounced Analysis for Live/Realtime Mode
  const runAnalysis = useCallback(async (data: GridSystemInput) => {
    setLoading(true);
    const result = await analyzeGridRisk(data);
    setAnalysis(result);
    setLoading(false);
  }, []);

  // Fetch Weather Logic
  const updateRealtimeWeather = async (targetCity: string) => {
    if (!targetCity) return;
    try {
      const weather = await fetchRealtimeWeather(targetCity);
      
      // Update location context in input data
      const locationCtx = {
        state: selectedState,
        city: selectedCity,
        zone: selectedZone,
        areas: areaList
      };

      // Merge with current state
      setInputData(prev => {
        const newData = { 
          ...prev, 
          weather,
          locationContext: locationCtx
        };
        // Trigger analysis on weather update
        runAnalysis(newData);
        return newData;
      });
      setLastWeatherUpdate(new Date());
    } catch (error) {
      console.error("Failed to update weather:", error);
    }
  };

  const handleLiveInputChange = (newData: GridSystemInput) => {
    setInputData(newData);
  };

  const handleReplayScrub = (idx: number) => {
    setReplayIndex(idx);
    const point = timeline[idx];
    setInputData(point.data);
    
    if (point.expected_output) {
      setAnalysis(point.expected_output);
      setLoading(false);
    } else {
      runAnalysis(point.data);
    }
  };

  const switchMode = (newMode: 'live' | 'replay' | 'realtime') => {
    setMode(newMode);
    setAnalysis(null);
    if (newMode === 'live') {
      setInputData(DEFAULT_INPUT);
    } else if (newMode === 'replay') {
      handleReplayScrub(0);
    } else if (newMode === 'realtime') {
      // Keep existing selection if valid
      if (selectedCity) {
         updateRealtimeWeather(selectedCity);
      }
    }
  };

  // Poll for weather updates in Realtime Mode
  useEffect(() => {
    if (mode === 'realtime' && selectedCity) {
      // Initial fetch
      updateRealtimeWeather(selectedCity);
      
      // Poll every 60 seconds
      const id = window.setInterval(() => {
        updateRealtimeWeather(selectedCity);
      }, 60000);
      
      weatherIntervalRef.current = id;
    } else {
      if (weatherIntervalRef.current) {
        clearInterval(weatherIntervalRef.current);
        weatherIntervalRef.current = null;
      }
    }
    
    return () => {
      if (weatherIntervalRef.current) {
        clearInterval(weatherIntervalRef.current);
      }
    };
  }, [mode, selectedCity, selectedState, selectedZone, areaList]);

  // Update input data context when zone changes without fetching weather
  useEffect(() => {
    if (mode === 'realtime' && selectedZone) {
       const locationCtx = {
        state: selectedState,
        city: selectedCity,
        zone: selectedZone,
        areas: areaList
      };
      setInputData(prev => ({ ...prev, locationContext: locationCtx }));
    }
  }, [selectedZone, areaList]);


  // Initial load for Live mode
  useEffect(() => {
    if (mode === 'live' && !analysis) {
       runAnalysis(inputData);
    }
  }, []);

  // --- Real-Time Geographic Handlers (Using Verified Hardcoded Data) ---

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newState = e.target.value;
    setSelectedState(newState);
    setSelectedCity("");
    setSelectedZone("");
    setCityList([]);
    setZoneList([]);
    setAreaList([]);
    setAnalysis(null);

    if (newState && INDIA_GEO_DATA[newState]) {
      setCityList(Object.keys(INDIA_GEO_DATA[newState]));
    }
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCity = e.target.value;
    setSelectedCity(newCity);
    setSelectedZone("");
    setZoneList([]);
    setAreaList([]);
    
    if (newCity && INDIA_GEO_DATA[selectedState] && INDIA_GEO_DATA[selectedState][newCity]) {
      setZoneList(Object.keys(INDIA_GEO_DATA[selectedState][newCity]));
    }
  };

  const handleZoneChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newZone = e.target.value;
    setSelectedZone(newZone);
    
    if (newZone && INDIA_GEO_DATA[selectedState][selectedCity][newZone]) {
      setAreaList(INDIA_GEO_DATA[selectedState][selectedCity][newZone]);
    } else {
      setAreaList([]);
    }
  };

  return (
    <div className="min-h-screen bg-cyber-dark text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* Header */}
      <header className="border-b border-cyber-border bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Zap className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">UPGEWS <span className="text-xs font-normal text-indigo-400 ml-1">v2.5-FLASH</span></h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Urban Power Grid Early-Warning System</p>
            </div>
          </div>

          <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button
              onClick={() => switchMode('live')}
              className={`flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                mode === 'live' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Terminal size={14} className="mr-2" />
              Live Simulation
            </button>
            <button
              onClick={() => switchMode('realtime')}
              className={`flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                mode === 'realtime' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Radio size={14} className="mr-2" />
              Real-Time
            </button>
            <button
              onClick={() => switchMode('replay')}
              className={`flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                mode === 'replay' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <History size={14} className="mr-2" />
              Historical Replay
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Replay Controls */}
        {mode === 'replay' && (
          <div className="mb-8 bg-slate-900 border border-indigo-900/30 p-6 rounded-xl shadow-lg relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
             <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-indigo-300 text-sm font-mono uppercase tracking-widest flex items-center">
                    {SCENARIO_INDIA_BLACKOUT_2012.name}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 flex items-center">
                    <AlertTriangle size={12} className="mr-1 text-yellow-500" />
                    This replay is calibrated using public reports from the 2012 North India Blackout.
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-[10px] font-mono uppercase">
                   <span className="flex items-center text-green-500"><div className="w-2 h-2 rounded-full bg-green-500 mr-1"></div> Stable</span>
                   <span className="text-slate-600">→</span>
                   <span className="flex items-center text-yellow-500"><div className="w-2 h-2 rounded-full bg-yellow-500 mr-1"></div> Warning</span>
                   <span className="text-slate-600">→</span>
                   <span className="flex items-center text-red-500"><div className="w-2 h-2 rounded-full bg-red-500 mr-1"></div> Critical</span>
                   <span className="text-slate-600">→</span>
                   <span className="flex items-center text-red-700 font-bold"><div className="w-2 h-2 rounded-full bg-red-700 mr-1 animate-pulse"></div> Collapse</span>
                </div>
             </div>
             
             <div className="relative pt-6 pb-2">
                <input 
                  type="range" 
                  min="0" 
                  max={timeline.length - 1} 
                  value={replayIndex}
                  onChange={(e) => handleReplayScrub(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 z-20 relative"
                />
                <div className="flex justify-between mt-4">
                  {timeline.map((point, idx) => (
                    <div 
                      key={idx} 
                      className={`flex flex-col items-center cursor-pointer transition-colors ${idx === replayIndex ? 'text-indigo-400' : 'text-slate-600'}`}
                      onClick={() => handleReplayScrub(idx)}
                    >
                      <span className="text-xs font-mono font-bold">{point.label}</span>
                      <span className="text-[10px] max-w-[80px] text-center hidden md:block mt-1 opacity-75">{point.description}</span>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        )}

        {/* Real-Time Geographic Selection Controls */}
        {mode === 'realtime' && (
          <div className="mb-8 bg-slate-900 border border-cyan-900/30 p-6 rounded-xl shadow-lg relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 animate-pulse"></div>
             <div className="flex flex-col gap-4">
                
                {/* Status Header */}
                <div className="flex items-center space-x-4">
                   <div className="p-3 bg-cyan-900/20 rounded-full border border-cyan-500/30">
                     <Radio className="text-cyan-400 w-6 h-6 animate-pulse" />
                   </div>
                   <div>
                     <h2 className="text-cyan-400 text-sm font-mono uppercase tracking-widest">
                        Real-Time Grid Monitoring
                     </h2>
                     <p className="text-xs text-slate-400 flex items-center mt-1">
                        Select Grid Zone to bind live environmental telemetry
                        {lastWeatherUpdate && (
                          <span className="ml-2 text-slate-500">• Telemetry Sync: {lastWeatherUpdate.toLocaleTimeString()}</span>
                        )}
                     </p>
                   </div>
                </div>

                {/* Cascading Dropdowns */}
                <div className="flex flex-col md:flex-row gap-4 mt-2 bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                    
                    {/* State Selector */}
                    <div className="flex-1">
                       <label className="block text-xs text-cyan-500/80 mb-1 uppercase font-bold tracking-wider">Region / State</label>
                       <div className="relative">
                         <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                         <select 
                           value={selectedState}
                           onChange={handleStateChange}
                           className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-md py-2 pl-9 pr-4 focus:ring-cyan-500 focus:border-cyan-500 outline-none appearance-none cursor-pointer hover:border-slate-500 transition-all"
                         >
                           <option value="">-- Select State --</option>
                           {INDIAN_STATES.map(state => (
                             <option key={state} value={state}>{state}</option>
                           ))}
                         </select>
                       </div>
                    </div>

                    {/* City Selector */}
                    <div className="flex-1">
                       <div className="flex justify-between items-center mb-1">
                          <label className={`block text-xs uppercase font-bold tracking-wider ${!selectedState ? 'text-slate-600' : 'text-cyan-500/80'}`}>Metro City</label>
                       </div>
                       <div className="relative">
                         <div className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center ${!selectedState ? 'text-slate-700' : 'text-slate-500'}`}>
                           <ChevronRight size={14} />
                         </div>
                         <select 
                           value={selectedCity}
                           onChange={handleCityChange}
                           disabled={!selectedState}
                           className={`w-full bg-slate-900 border text-slate-200 text-sm rounded-md py-2 pl-9 pr-4 outline-none appearance-none transition-all ${!selectedState ? 'border-slate-800 text-slate-600 cursor-not-allowed' : 'border-slate-700 cursor-pointer focus:ring-cyan-500 focus:border-cyan-500 hover:border-slate-500'}`}
                         >
                           <option value="">-- Select City --</option>
                           {cityList.map(city => (
                             <option key={city} value={city}>{city}</option>
                           ))}
                         </select>
                       </div>
                    </div>

                    {/* Zone Selector */}
                    <div className="flex-1">
                       <div className="flex justify-between items-center mb-1">
                         <label className={`block text-xs uppercase font-bold tracking-wider ${!selectedCity ? 'text-slate-600' : 'text-cyan-500/80'}`}>Grid Zone</label>
                       </div>
                       <div className="relative">
                         <div className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center ${!selectedCity ? 'text-slate-700' : 'text-slate-500'}`}>
                           <Zap size={14} />
                         </div>
                         <select 
                           value={selectedZone}
                           onChange={handleZoneChange}
                           disabled={!selectedCity}
                           className={`w-full bg-slate-900 border text-slate-200 text-sm rounded-md py-2 pl-9 pr-4 outline-none appearance-none transition-all ${!selectedCity ? 'border-slate-800 text-slate-600 cursor-not-allowed' : 'border-slate-700 cursor-pointer focus:ring-cyan-500 focus:border-cyan-500 hover:border-slate-500'}`}
                         >
                           <option value="">-- Select Zone --</option>
                           {zoneList.map(zone => (
                             <option key={zone} value={zone}>{zone}</option>
                           ))}
                         </select>
                       </div>
                    </div>
                </div>

                {/* Areas Display */}
                {selectedZone && areaList.length > 0 && (
                  <div className="mt-2 pl-2 border-l-2 border-cyan-500/50">
                    <h4 className="text-[10px] text-cyan-400 uppercase tracking-widest mb-2">Localities Monitored in {selectedZone}</h4>
                    <div className="flex flex-wrap gap-2">
                      {areaList.map((area, idx) => (
                        <span key={idx} className="bg-cyan-900/30 text-cyan-200 text-xs px-2 py-1 rounded border border-cyan-500/20 shadow-sm animate-pulse-once">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
             </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <div className={`bg-cyber-panel border rounded-xl shadow-lg overflow-hidden transition-colors ${mode === 'realtime' ? 'border-cyan-900/30' : 'border-cyber-border'}`}>
              <div className="p-4 bg-slate-800/50 border-b border-cyber-border flex justify-between items-center">
                <h3 className="text-sm font-bold text-slate-200 flex items-center">
                  <Terminal size={16} className={`mr-2 ${mode === 'realtime' ? 'text-cyan-400' : 'text-indigo-400'}`} />
                  System Inputs
                </h3>
                {mode === 'live' && (
                  <button 
                    onClick={() => { setInputData(DEFAULT_INPUT); runAnalysis(DEFAULT_INPUT); }}
                    className="text-xs text-slate-500 hover:text-white flex items-center"
                  >
                    <RotateCcw size={12} className="mr-1" /> Reset
                  </button>
                )}
              </div>
              
              <SimulationPanel 
                input={inputData} 
                onChange={handleLiveInputChange} 
                isReadOnly={mode === 'replay'} 
                isWeatherReadOnly={mode === 'realtime'}
              />
              
              {/* Manual Run Button (Visible in Live & Realtime) */}
              {(mode === 'live' || mode === 'realtime') && (
                <div className="p-4 bg-slate-900/50 border-t border-cyber-border">
                  <button
                    onClick={() => runAnalysis(inputData)}
                    disabled={loading || (mode === 'realtime' && !selectedCity)}
                    className={`w-full py-3 text-white font-bold rounded-lg shadow-lg transition-all flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed ${
                      mode === 'realtime' 
                        ? 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-500/20' 
                        : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20'
                    }`}
                  >
                    {loading ? (
                      <span className="animate-pulse">Processing...</span>
                    ) : (
                      <>
                        <Play size={18} className="mr-2" /> 
                        {mode === 'realtime' ? 'Recalculate Risk' : 'Run AI Analysis'}
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
            
            <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30 text-xs text-slate-500">
               <strong className="block text-slate-400 mb-2">Safety Protocols Active</strong>
               This system is a decision-support tool. Predictions are probabilistic estimates based on Gemini 2.5 Flash reasoning models. Human verification required for all critical switching operations.
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="lg:col-span-8">
            <AnalysisDashboard analysis={analysis} loading={loading} />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;