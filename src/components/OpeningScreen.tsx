import React from 'react';
import { AppMode } from '../types';
import { IndonesianFlag } from './IndonesianFlag';
import { Play, Sliders, Monitor, Sparkles, Trophy, Award, MapPin, Calendar, Heart } from 'lucide-react';

interface OpeningScreenProps {
  onStartGame: (mode: AppMode) => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({ onStartGame }) => {
  return (
    <div id="opening-screen" className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex flex-col items-center justify-between p-6 select-none">
      {/* Dynamic Background Festive Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/40 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Red White Ribbon Header */}
      <div className="w-full max-w-5xl flex items-center justify-between border-b border-red-900/50 pb-4 z-10">
        <div className="flex items-center space-x-3">
          <IndonesianFlag className="w-8 h-5 sm:w-10 sm:h-6" />
          <div>
            <h3 className="font-extrabold text-sm tracking-wider text-red-500 uppercase">Peringatan Kemerdekaan</h3>
            <p className="text-xs text-slate-400">Republik Indonesia Ke-81</p>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 px-4 py-1.5 rounded-full text-xs text-slate-300 flex items-center space-x-2">
          <MapPin className="w-3.5 h-3.5 text-red-500" />
          <span>KP CINANGKA — DESA WARGALUYU</span>
        </div>
      </div>

      {/* Hero Core Card */}
      <div className="my-auto text-center max-w-4xl z-10 space-y-8 py-8">
        {/* Independence Emblem & Year Badge */}
        <div className="inline-flex flex-col items-center">
          <div className="relative mb-3">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-b from-red-600 to-red-800 flex items-center justify-center shadow-2xl shadow-red-600/40 border-4 border-white/20">
              <span className="text-5xl sm:text-6xl font-black text-white tracking-tighter drop-shadow-md">81</span>
            </div>
            <div className="absolute -bottom-2 bg-white text-red-700 font-extrabold text-[11px] px-3 py-0.5 rounded-full uppercase tracking-wider shadow border border-red-200">
              TH. INDONESIA
            </div>
          </div>

          <p className="text-red-400 font-extrabold tracking-widest text-xs uppercase flex items-center justify-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>SEMANGAT KEMERDEKAAN 17 AGUSTUS</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </p>
        </div>

        {/* Main Title */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-red-400 tracking-tight drop-shadow-lg uppercase">
            CINANGKA GAME SHOW
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            Aplikasi Game Show Interaktif HUT RI Ke-81 Antar RT/RW
          </p>
        </div>

        {/* Location & Organization Badge */}
        <div className="inline-flex items-center space-x-3 bg-slate-900/90 border border-red-900/60 px-6 py-3 rounded-2xl shadow-xl">
          <Calendar className="w-5 h-5 text-red-500" />
          <div className="text-left text-xs sm:text-sm">
            <p className="font-bold text-white">KP. CINANGKA RT 004 RW 007</p>
            <p className="text-slate-400">DESA WARGALUYU • PANITIA PERINGATAN HUT RI</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          {/* Start Operator Mode */}
          <button
            onClick={() => onStartGame('operator')}
            className="w-full sm:w-auto flex-1 group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold px-6 py-4 rounded-2xl shadow-xl shadow-red-600/30 border border-red-400/30 transition-all transform hover:-translate-y-1 flex items-center justify-center space-x-3"
          >
            <Sliders className="w-5 h-5 text-red-200 group-hover:rotate-12 transition" />
            <div className="text-left">
              <div className="text-xs text-red-200 font-semibold uppercase">Laptop Panitia</div>
              <div className="text-base font-black">MODE OPERATOR</div>
            </div>
          </button>

          {/* Start Projector Mode */}
          <button
            onClick={() => onStartGame('projector')}
            className="w-full sm:w-auto flex-1 group bg-slate-800 hover:bg-slate-700 text-white font-extrabold px-6 py-4 rounded-2xl shadow-xl border border-slate-700 transition-all transform hover:-translate-y-1 flex items-center justify-center space-x-3"
          >
            <Monitor className="w-5 h-5 text-amber-400 group-hover:scale-110 transition" />
            <div className="text-left">
              <div className="text-xs text-amber-400/90 font-semibold uppercase">Layar Besar</div>
              <div className="text-base font-black">MODE PROYEKTOR</div>
            </div>
          </button>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-400 pt-6">
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex flex-col items-center">
            <span className="text-xl mb-1">🎯</span>
            <span className="font-bold text-slate-200">Tebak Gambar</span>
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex flex-col items-center">
            <span className="text-xl mb-1">🎵</span>
            <span className="font-bold text-slate-200">Tebak Lagu</span>
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex flex-col items-center">
            <span className="text-xl mb-1">🧠</span>
            <span className="font-bold text-slate-200">Memory Challenge</span>
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex flex-col items-center">
            <span className="text-xl mb-1">🏆</span>
            <span className="font-bold text-slate-200">Scoreboard Realtime</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full max-w-5xl border-t border-slate-800 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 z-10">
        <p className="flex items-center space-x-1">
          <span>Dibuat dengan</span>
          <Heart className="w-3.5 h-3.5 text-red-500 inline fill-red-500" />
          <span>untuk Warga Kp. Cinangka Desa Wargaluyu</span>
        </p>
        <p className="mt-2 sm:mt-0">Dirancang untuk Layar Proyektor & Laptop Panitia</p>
      </div>
    </div>
  );
};
