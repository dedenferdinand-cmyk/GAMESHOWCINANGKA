import React from 'react';
import { GameState, Team, GameRound } from '../../types';
import { ScoreboardWidget } from '../ScoreboardWidget';
import { 
  Play, 
  Pause, 
  SkipForward, 
  Eye, 
  Plus, 
  Minus, 
  RotateCcw, 
  Trophy, 
  Clock, 
  CheckCircle2, 
  XCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface DashboardViewProps {
  state: GameState;
  teams: Team[];
  onUpdateState: (partial: Partial<GameState>) => void;
  onAdjustScore: (teamId: string, amount: number) => void;
  onNextQuestion: () => void;
  onResetGame: () => void;
  onSelectRound: (round: GameRound) => void;
  totalGambar: number;
  totalLagu: number;
  totalMemory: number;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  teams = [],
  onUpdateState,
  onAdjustScore,
  onNextQuestion,
  onResetGame,
  onSelectRound,
  totalGambar,
  totalLagu,
  totalMemory
}) => {
  const safeTeams = (teams || []).filter(Boolean);
  const selectedTeam = (safeTeams.find(t => t.id === state.selectedTeamId)) || safeTeams[0] || { id: 'red', name: 'TIM', color: '#ef4444', score: 0 };

  const getRoundLabel = (r: GameRound) => {
    switch (r) {
      case 'TEBAK_GAMBAR': return '🎯 TEBAK GAMBAR';
      case 'TEBAK_LAGU': return '🎵 TEBAK LAGU';
      case 'MEMORY': return '🧠 MEMORY CHALLENGE';
      case 'SCOREBOARD': return '🏆 SCOREBOARD';
      case 'FINAL': return '🥇 FINAL PODIUM';
      default: return '🇮🇩 HALAMAN UTAMA';
    }
  };

  const getQuestionInfo = () => {
    if (state.currentRound === 'TEBAK_GAMBAR') {
      return `Soal ${state.currentQuestionIndexGambar + 1} dari ${totalGambar}`;
    }
    if (state.currentRound === 'TEBAK_LAGU') {
      return `Soal ${state.currentQuestionIndexLagu + 1} dari ${totalLagu}`;
    }
    if (state.currentRound === 'MEMORY') {
      return `Level ${state.currentMemoryLevelIndex + 1} dari ${totalMemory}`;
    }
    return 'Tampilan Bebas';
  };

  return (
    <div id="operator-dashboard-view" className="space-y-6 select-none">
      {/* Top Banner Status Game */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
          <div>
            <span className="text-[10px] font-black tracking-wider text-red-500 uppercase bg-red-950/80 px-2.5 py-0.5 rounded-full border border-red-900">
              STATUS PERMAINAN
            </span>
            <h2 className="text-2xl font-black text-white mt-1">
              {getRoundLabel(state.currentRound)}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">{getQuestionInfo()}</p>
          </div>

          <div className="flex items-center space-x-3">
            {/* Timer Status */}
            <div className="bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl flex items-center space-x-3">
              <Clock className={`w-5 h-5 ${state.isTimerRunning ? 'text-amber-400 animate-spin' : 'text-slate-500'}`} />
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">COUNTDOWN</p>
                <p className="text-xl font-black font-mono text-amber-400">{state.countdownSeconds}s</p>
              </div>
            </div>

            {/* Answer Status */}
            <div className="bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl flex items-center space-x-3">
              <HelpCircle className={`w-5 h-5 ${state.showAnswer ? 'text-emerald-400' : 'text-slate-500'}`} />
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">JAWABAN</p>
                <p className="text-xs font-bold text-slate-200">
                  {state.showAnswer ? 'TERBUKA 👁' : 'TERTUTUP 🙈'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Select Round Switcher */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onSelectRound('TEBAK_GAMBAR')}
            className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition ${
              state.currentRound === 'TEBAK_GAMBAR'
                ? 'bg-red-600 border-red-500 text-white shadow-lg'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🎯 TEBAK GAMBAR
          </button>
          <button
            onClick={() => onSelectRound('TEBAK_LAGU')}
            className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition ${
              state.currentRound === 'TEBAK_LAGU'
                ? 'bg-red-600 border-red-500 text-white shadow-lg'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🎵 TEBAK LAGU
          </button>
          <button
            onClick={() => onSelectRound('MEMORY')}
            className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition ${
              state.currentRound === 'MEMORY'
                ? 'bg-red-600 border-red-500 text-white shadow-lg'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🧠 MEMORY CHALLENGE
          </button>
          <button
            onClick={() => onSelectRound('SCOREBOARD')}
            className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition ${
              state.currentRound === 'SCOREBOARD'
                ? 'bg-amber-600 border-amber-500 text-black shadow-lg'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            🏆 TAMPILKAN SCOREBOARD
          </button>
        </div>
      </div>

      {/* Main Control Panel Buttons */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center space-x-2">
          <span>🎛️ KONTROL OPERATOR CEPAT</span>
        </h3>

        {/* Primary Action Button Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Mulai / Pause Timer */}
          <button
            onClick={() => {
              if (!state.isTimerRunning && state.countdownSeconds <= 0) {
                onUpdateState({ isTimerRunning: true, countdownSeconds: 15 });
              } else {
                onUpdateState({ isTimerRunning: !state.isTimerRunning });
              }
            }}
            className={`flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-black text-xs transition shadow-md ${
              state.isTimerRunning
                ? 'bg-amber-600 hover:bg-amber-500 text-black'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            {state.isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{state.isTimerRunning ? 'PAUSE COUNTDOWN' : 'MULAI COUNTDOWN'}</span>
          </button>

          {/* Tampilkan / Sembunyikan Jawaban */}
          <button
            onClick={() => onUpdateState({ showAnswer: !state.showAnswer })}
            className="bg-blue-600 hover:bg-blue-500 text-white py-3 px-4 rounded-xl font-black text-xs transition shadow-md flex items-center justify-center space-x-2"
          >
            <Eye className="w-4 h-4" />
            <span>{state.showAnswer ? 'SEMBUNYIKAN' : 'TAMPILKAN JAWABAN'}</span>
          </button>

          {/* Soal Berikutnya */}
          <button
            onClick={onNextQuestion}
            className="bg-purple-600 hover:bg-purple-500 text-white py-3 px-4 rounded-xl font-black text-xs transition shadow-md flex items-center justify-center space-x-2"
          >
            <SkipForward className="w-4 h-4" />
            <span>SOAL BERIKUTNYA</span>
          </button>

          {/* Reset Countdown */}
          <button
            onClick={() => onUpdateState({ countdownSeconds: 15, isTimerRunning: false })}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 py-3 px-4 rounded-xl font-bold text-xs transition border border-slate-700 flex items-center justify-center space-x-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>RESET TIMER</span>
          </button>
        </div>

        {/* Quick Puzzle Controls if in TEBAK_GAMBAR round */}
        {state.currentRound === 'TEBAK_GAMBAR' && (
          <div className="border-t border-slate-800 pt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>KONTROL PUZZLE GAMBAR</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-slate-300 bg-slate-950 px-2.5 py-0.5 rounded-full border border-slate-800">
                {(state.puzzleRevealedTiles || []).length} / 16 Potongan Terbuka
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  const current = Array.isArray(state.puzzleRevealedTiles) ? state.puzzleRevealedTiles : [];
                  const unrevealed = Array.from({ length: 16 }, (_, i) => i).filter(i => !current.includes(i));
                  if (unrevealed.length > 0) {
                    const choice = unrevealed[Math.floor(Math.random() * unrevealed.length)];
                    onUpdateState({ puzzleRevealedTiles: [...current, choice] });
                  }
                }}
                disabled={(state.puzzleRevealedTiles || []).length >= 16}
                className="bg-amber-500 hover:bg-amber-400 text-black font-extrabold py-2.5 px-3 rounded-xl text-xs transition flex items-center justify-center space-x-1.5 disabled:opacity-40"
              >
                <Plus className="w-4 h-4" />
                <span>Buka 1 Potongan</span>
              </button>

              <button
                onClick={() => onUpdateState({ puzzleRevealedTiles: Array.from({ length: 16 }, (_, i) => i) })}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold py-2.5 px-3 rounded-xl text-xs transition"
              >
                Buka Semua
              </button>

              <button
                onClick={() => onUpdateState({ puzzleRevealedTiles: [] })}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold py-2.5 px-3 rounded-xl text-xs transition"
              >
                Tutup Semua
              </button>
            </div>
          </div>
        )}

        {/* Team Scoring Panel */}
        <div className="border-t border-slate-800 pt-4 space-y-3">
          <p className="text-xs font-extrabold text-slate-300 uppercase">
            BERIKAN POIN UNTUK TIM TERPILIH:
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {/* Team Picker */}
            {safeTeams.map((t, idx) => (
              <button
                key={t.id ? `${t.id}-${idx}` : `team-${idx}`}
                onClick={() => onUpdateState({ selectedTeamId: t.id })}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition flex items-center space-x-2 border ${
                  state.selectedTeamId === t.id
                    ? 'bg-slate-800 border-white text-white ring-2 ring-white/50'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.color || '#3b82f6' }} />
                <span>{t.name || 'TIM'}</span>
                <span className="font-mono text-amber-400">({t.score ?? 0})</span>
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3 pt-2">
            <button
              onClick={() => onAdjustScore(selectedTeam.id, 10)}
              className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-black py-3 px-4 rounded-xl shadow-lg transition flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>BENAR (+10 POIN - {selectedTeam.name || 'TIM'})</span>
            </button>

            <button
              onClick={() => onAdjustScore(selectedTeam.id, -10)}
              className="bg-red-950 hover:bg-red-900 border border-red-800 text-red-300 font-bold py-3 px-4 rounded-xl transition flex items-center justify-center space-x-2 text-xs"
            >
              <XCircle className="w-4 h-4" />
              <span>KURANGI 10 POIN</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Scoreboard */}
      <div className="space-y-2">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">
          SCOREBOARD REALTIME SEMUA TIM
        </h3>
        <ScoreboardWidget
          teams={teams}
          lastScoredTeamId={state.lastScoredTeamId}
          lastPointsAdded={state.lastPointsAdded}
          scoreAnimationKey={state.scoreAnimationKey}
          onAdjustScore={onAdjustScore}
          selectedTeamId={state.selectedTeamId}
          onSelectTeam={(id) => onUpdateState({ selectedTeamId: id })}
        />
      </div>
    </div>
  );
};
