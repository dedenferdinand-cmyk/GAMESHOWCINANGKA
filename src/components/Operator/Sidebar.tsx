import React from 'react';
import { GameRound } from '../../types';
import { 
  Home, 
  Image as ImageIcon, 
  Music, 
  Brain, 
  Trophy, 
  Users, 
  Sliders, 
  FileSpreadsheet, 
  Code, 
  FileText,
  Play
} from 'lucide-react';

export type OperatorTab = 
  | 'dashboard' 
  | 'tebak_gambar' 
  | 'tebak_lagu' 
  | 'memory' 
  | 'scoreboard' 
  | 'peserta' 
  | 'pengaturan' 
  | 'hasil' 
  | 'panduan';

interface SidebarProps {
  activeTab: OperatorTab;
  setActiveTab: (tab: OperatorTab) => void;
  currentRound: GameRound;
  setCurrentRound: (round: GameRound) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  currentRound,
  setCurrentRound
}) => {
  const navItems: { id: OperatorTab; label: string; icon: React.ReactNode; round?: GameRound }[] = [
    { id: 'dashboard', label: '🏠 Dashboard', icon: <Home className="w-4 h-4" /> },
    { id: 'tebak_gambar', label: '🎯 Tebak Gambar', icon: <ImageIcon className="w-4 h-4" />, round: 'TEBAK_GAMBAR' },
    { id: 'tebak_lagu', label: '🎵 Tebak Lagu', icon: <Music className="w-4 h-4" />, round: 'TEBAK_LAGU' },
    { id: 'memory', label: '🧠 Memory Challenge', icon: <Brain className="w-4 h-4" />, round: 'MEMORY' },
    { id: 'scoreboard', label: '🏆 Scoreboard', icon: <Trophy className="w-4 h-4" />, round: 'SCOREBOARD' },
    { id: 'peserta', label: '👥 Peserta / Tim', icon: <Users className="w-4 h-4" /> },
    { id: 'pengaturan', label: '⚙️ Pengaturan Sheets', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: 'hasil', label: '📊 Hasil Permainan', icon: <FileText className="w-4 h-4" /> },
    { id: 'panduan', label: '📜 Panduan & Code.gs', icon: <Code className="w-4 h-4" /> },
  ];

  return (
    <aside id="operator-sidebar" className="w-64 bg-slate-900 border-r border-slate-800 text-white flex flex-col justify-between shrink-0 select-none">
      <div className="p-4 space-y-4">
        {/* Sidebar Header */}
        <div className="border-b border-slate-800 pb-3">
          <p className="text-[10px] font-bold text-red-400 tracking-wider uppercase">DASHBOARD PANITIA</p>
          <h2 className="text-base font-black text-white">MODE OPERATOR</h2>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.round) {
                    setCurrentRound(item.round);
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                  isActive
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.round && currentRound === item.round && (
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Quick Finalize Game Trigger */}
      <div className="p-4 border-t border-slate-800 space-y-2">
        <button
          onClick={() => {
            setCurrentRound('FINAL');
            setActiveTab('scoreboard');
          }}
          className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-black font-extrabold py-2.5 px-3 rounded-xl text-xs shadow-lg flex items-center justify-center space-x-2 transition"
        >
          <Trophy className="w-4 h-4 fill-black" />
          <span>AKHIRI & BUKA FINAL</span>
        </button>

        <p className="text-[10px] text-slate-500 text-center">
          Cinangka Game Show v1.0 • 2026
        </p>
      </div>
    </aside>
  );
};
