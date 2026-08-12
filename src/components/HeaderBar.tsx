import React, { useState, useEffect } from 'react';
import { AppMode, GameRound } from '../types';
import { IndonesianFlag } from './IndonesianFlag';
import { Maximize, Minimize, Volume2, VolumeX, Radio, Monitor, Sliders, Play, Home } from 'lucide-react';

interface HeaderBarProps {
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  currentRound: GameRound;
  setCurrentRound: (round: GameRound) => void;
  appsScriptUrl: string;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  appMode,
  setAppMode,
  currentRound,
  setCurrentRound,
  appsScriptUrl,
  soundEnabled,
  setSoundEnabled
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => console.error(err));
    } else {
      document.exitFullscreen().catch(err => console.error(err));
    }
  };

  return (
    <header id="header-bar" className="bg-slate-900 border-b border-red-900/40 text-white px-4 py-2.5 flex items-center justify-between shadow-md select-none z-50">
      {/* Brand & Round Title */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => setAppMode('welcome')}
          className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 px-3 py-1.5 rounded-lg text-white font-bold text-sm shadow transition"
          title="Ke Halaman Utama"
        >
          <IndonesianFlag className="w-5 h-3.5" />
          <span>CINANGKA GAME SHOW</span>
        </button>

        <div className="hidden sm:flex items-center space-x-2 text-xs bg-slate-800 border border-slate-700 px-3 py-1 rounded-full text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-semibold text-slate-200">HUT RI Ke-81</span>
          <span className="text-slate-500">•</span>
          <span>Desa Wargaluyu</span>
        </div>
      </div>

      {/* Mode Switcher Buttons */}
      <div className="flex items-center space-x-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
        <button
          onClick={() => setAppMode('operator')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            appMode === 'operator'
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>OPERATOR</span>
        </button>

        <button
          onClick={() => setAppMode('projector')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            appMode === 'projector'
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>PROYEKTOR</span>
        </button>
      </div>

      {/* Utilities: Cloud Status, Sound, Fullscreen */}
      <div className="flex items-center space-x-2">
        {/* Apps Script Connection Badge */}
        <div 
          className={`hidden md:flex items-center space-x-1.5 text-xs px-2.5 py-1 rounded-full border ${
            appsScriptUrl 
              ? 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300' 
              : 'bg-amber-950/60 border-amber-600/50 text-amber-300'
          }`}
          title={appsScriptUrl ? 'Terhubung ke Google Sheets' : 'Menggunakan Penyimpanan Lokal'}
        >
          <Radio className={`w-3 h-3 ${appsScriptUrl ? 'text-emerald-400 animate-pulse' : 'text-amber-400'}`} />
          <span className="font-medium text-[11px]">
            {appsScriptUrl ? 'Google Sheets' : 'Lokal Mode'}
          </span>
        </div>

        {/* Mute/Unmute */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`p-2 rounded-lg border text-xs font-medium transition ${
            soundEnabled
              ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
              : 'bg-red-950/80 border-red-800/80 text-red-300 hover:bg-red-900'
          }`}
          title={soundEnabled ? 'Matikan Suara' : 'Aktifkan Suara'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-red-400" />}
        </button>

        {/* Fullscreen Button */}
        <button
          onClick={toggleFullscreen}
          className="flex items-center space-x-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-medium transition"
          title="Layar Penuh"
        >
          {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4 text-amber-400" />}
          <span className="hidden lg:inline">{isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}</span>
        </button>
      </div>
    </header>
  );
};
