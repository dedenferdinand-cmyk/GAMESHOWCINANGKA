import React, { useEffect } from 'react';
import { Team } from '../types';
import confetti from 'canvas-confetti';
import { Trophy, Award, Medal, Sparkles, RefreshCw, X } from 'lucide-react';
import { playWinnerFanfare } from '../lib/soundEffects';

interface WinnerModalProps {
  teams: Team[];
  onClose?: () => void;
  onResetGame?: () => void;
  soundEnabled?: boolean;
}

export const WinnerModal: React.FC<WinnerModalProps> = ({
  teams,
  onClose,
  onResetGame,
  soundEnabled = true
}) => {
  const safeTeams = (teams || []).filter(Boolean);
  // Sort teams descending by score
  const sorted = [...safeTeams].sort((a, b) => (b?.score ?? 0) - (a?.score ?? 0));

  useEffect(() => {
    // Trigger confetti explosion
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    if (soundEnabled) {
      playWinnerFanfare();
    }

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ef4444', '#ffffff', '#eab308', '#22c55e', '#3b82f6']
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ef4444', '#ffffff', '#eab308', '#22c55e', '#3b82f6']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, [soundEnabled]);

  const champion = sorted[0];
  const runnerUp = sorted[1];
  const thirdPlace = sorted[2];
  const fourthPlace = sorted[3];

  return (
    <div id="winner-modal" className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 select-none overflow-y-auto">
      <div className="bg-slate-900 border-2 border-amber-500/80 rounded-3xl p-6 sm:p-10 max-w-4xl w-full text-center text-white shadow-2xl relative overflow-hidden">
        {/* Close button if provided */}
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
        )}

        {/* Top Header */}
        <div className="space-y-2 mb-8">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-800 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-white shadow">
            <span>🇮🇩 PERINGATAN HUT RI KE-81</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-amber-400 tracking-tight">
            🏆 PENGUMUMAN JUARA
          </h2>
          <p className="text-slate-400 text-sm font-medium">
            CINANGKA GAME SHOW • KP. CINANGKA DESA WARGALUYU
          </p>
        </div>

        {/* Podium Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8 items-end">
          {/* Runner Up - 2nd Place */}
          {runnerUp && (
            <div className="bg-slate-800/80 border-2 border-slate-400/60 rounded-2xl p-5 shadow-xl order-2 md:order-1 transform hover:-translate-y-1 transition">
              <div className="w-12 h-12 rounded-full bg-slate-300 text-slate-900 font-black text-xl flex items-center justify-center mx-auto mb-2 border-2 border-white shadow">
                🥈
              </div>
              <p className="text-xs text-slate-400 font-bold uppercase">JUARA 2</p>
              <h3 className="text-xl font-black text-white my-1" style={{ color: runnerUp.color }}>
                {runnerUp.name}
              </h3>
              <div className="text-2xl font-black text-amber-400 font-mono">{runnerUp.score} <span className="text-xs text-slate-400 font-normal">POIN</span></div>
            </div>
          )}

          {/* Champion - 1st Place */}
          {champion && (
            <div className="bg-gradient-to-b from-amber-950/80 to-slate-900 border-4 border-amber-400 rounded-3xl p-6 shadow-2xl order-1 md:order-2 transform scale-105 relative">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-amber-400 text-black font-black text-xs px-4 py-1 rounded-full uppercase shadow flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PEMENANG UTAMA</span>
              </div>

              <div className="w-16 h-16 rounded-full bg-amber-400 text-slate-950 font-black text-3xl flex items-center justify-center mx-auto mb-3 border-4 border-white shadow-xl animate-bounce">
                🥇
              </div>
              <p className="text-xs text-amber-300 font-black uppercase tracking-wider">JUARA 1</p>
              <h3 className="text-2xl sm:text-3xl font-black text-white my-2 uppercase" style={{ color: champion.color }}>
                {champion.name}
              </h3>
              <div className="text-4xl sm:text-5xl font-black text-amber-400 font-mono">{champion.score} <span className="text-sm text-slate-300">POIN</span></div>
            </div>
          )}

          {/* 3rd Place */}
          {thirdPlace && (
            <div className="bg-slate-800/80 border-2 border-amber-700/60 rounded-2xl p-5 shadow-xl order-3 transform hover:-translate-y-1 transition">
              <div className="w-12 h-12 rounded-full bg-amber-800 text-amber-100 font-black text-xl flex items-center justify-center mx-auto mb-2 border-2 border-white shadow">
                🥉
              </div>
              <p className="text-xs text-amber-600 font-bold uppercase">JUARA 3</p>
              <h3 className="text-xl font-black text-white my-1" style={{ color: thirdPlace.color }}>
                {thirdPlace.name}
              </h3>
              <div className="text-2xl font-black text-amber-400 font-mono">{thirdPlace.score} <span className="text-xs text-slate-400 font-normal">POIN</span></div>
            </div>
          )}
        </div>

        {/* 4th Place if exists */}
        {fourthPlace && (
          <div className="inline-flex items-center space-x-3 bg-slate-800/60 border border-slate-700 px-5 py-2 rounded-xl text-xs text-slate-300 mb-6">
            <span className="font-bold">Peringkat 4:</span>
            <span className="font-extrabold" style={{ color: fourthPlace.color }}>{fourthPlace.name}</span>
            <span>({fourthPlace.score} Poin)</span>
          </div>
        )}

        {/* Closing Banner */}
        <div className="border-t border-slate-800 pt-6 space-y-3">
          <p className="text-lg font-black text-red-500 uppercase tracking-widest">
            🇮🇩 TERIMA KASIH KEPADA SELURUH PESERTA & WARGA!
          </p>
          <p className="text-xs text-slate-400">
            CINANGKA GAME SHOW • MERDEKA! MERDEKA! MERDEKA!
          </p>

          {onResetGame && (
            <div className="pt-4">
              <button
                onClick={onResetGame}
                className="bg-red-600 hover:bg-red-500 text-white font-extrabold px-6 py-3 rounded-xl shadow-lg transition flex items-center justify-center space-x-2 mx-auto"
              >
                <RefreshCw className="w-4 h-4" />
                <span>MULAI GAME BARU</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
