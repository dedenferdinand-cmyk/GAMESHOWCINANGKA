import React from 'react';
import { GameState, MemoryLevel, Team } from '../../types';
import { 
  Brain, 
  Play, 
  Pause, 
  RotateCcw, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  XCircle,
  Clock,
  ChevronLeft, 
  ChevronRight, 
  HelpCircle, 
  Sparkles 
} from 'lucide-react';

interface MemoryOperatorProps {
  state: GameState;
  levels: MemoryLevel[];
  teams: Team[];
  onUpdateState: (partial: Partial<GameState>) => void;
  onAdjustScore: (teamId: string, amount: number) => void;
}

export const MemoryOperator: React.FC<MemoryOperatorProps> = ({
  state,
  levels,
  teams = [],
  onUpdateState,
  onAdjustScore
}) => {
  const currentIdx = state.currentMemoryLevelIndex;
  const currentLevel = levels[currentIdx] || levels[0] || { poin: 10 };
  const safeTeams = (teams || []).filter(Boolean);
  const selectedTeam = (safeTeams.find(t => t.id === state.selectedTeamId)) || safeTeams[0] || { id: 'red', name: 'TIM', color: '#ef4444', score: 0 };

  const handleNext = () => {
    if (currentIdx < levels.length - 1) {
      onUpdateState({
        currentMemoryLevelIndex: currentIdx + 1,
        memoryPhase: 'SHOW',
        memoryTimerSeconds: 10,
        isMemoryTimerRunning: false,
        showAnswer: false
      });
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      onUpdateState({
        currentMemoryLevelIndex: currentIdx - 1,
        memoryPhase: 'SHOW',
        memoryTimerSeconds: 10,
        isMemoryTimerRunning: false,
        showAnswer: false
      });
    }
  };

  return (
    <div id="memory-operator" className="space-y-6 select-none">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xl">🧠</span>
            <h2 className="text-xl font-black text-white">GAME SHOW 3 — MEMORY CHALLENGE</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {currentLevel?.namaLevel} • Tampilkan 10 Detik → Sembunyikan → Jawab Pertanyaan
          </p>
        </div>

        {/* Level Selector */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-white disabled:opacity-40 hover:bg-slate-700 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-black px-3 py-2 bg-slate-950 rounded-xl border border-slate-800 text-amber-400 font-mono">
            LEVEL {currentLevel?.levelNumber || currentIdx + 1} / {levels.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentIdx === levels.length - 1}
            className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-white disabled:opacity-40 hover:bg-slate-700 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Memory Challenge Stage */}
      {currentLevel && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Objects & Question Canvas */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
            {/* Phase Bar */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-black text-red-400 bg-red-950 px-3 py-1 rounded-full border border-red-900 uppercase">
                FASE MEMORY: {state.memoryPhase}
              </span>
              <span className="text-xs font-black text-amber-400">
                NILAI: {currentLevel.poin} POIN
              </span>
            </div>

            {/* Objects Grid Preview */}
            <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 min-h-[220px] flex flex-col items-center justify-center relative">
              {state.memoryPhase === 'SHOW' || state.memoryPhase === 'REVEAL' ? (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 w-full max-w-lg mx-auto">
                  {currentLevel.objekList.map((obj) => (
                    <div
                      key={obj.id}
                      className="aspect-square bg-slate-900 border-2 border-slate-700 hover:border-amber-400 rounded-2xl flex flex-col items-center justify-center p-2 shadow transition transform hover:scale-105"
                    >
                      <span className="text-3xl sm:text-4xl">{obj.emoji}</span>
                      <span className="text-[10px] text-slate-400 font-bold mt-1 truncate max-w-full">
                        {obj.nama}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                /* Hidden Phase Question Screen */
                <div className="text-center space-y-4 py-8">
                  <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 font-black text-2xl flex items-center justify-center mx-auto border-2 border-amber-500 animate-pulse">
                    ❓
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white max-w-md mx-auto">
                    "{currentLevel.pertanyaan}"
                  </h3>
                  <p className="text-xs text-slate-400">
                    Objek telah disembunyikan. Minta peserta menjawab sekarang!
                  </p>
                </div>
              )}
            </div>

            {/* Answer Display */}
            <div className="pt-2">
              {state.showAnswer || state.memoryPhase === 'REVEAL' ? (
                <div className="bg-emerald-950/80 border-2 border-emerald-500 p-4 rounded-2xl text-emerald-300 font-black text-base text-center">
                  JAWABAN BENAR: {currentLevel.jawaban}
                </div>
              ) : (
                <button
                  onClick={() => onUpdateState({ showAnswer: true, memoryPhase: 'REVEAL' })}
                  className="w-full bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/50 py-3 rounded-xl font-bold text-xs transition flex items-center justify-center space-x-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>TAMPILKAN JAWABAN BENAR</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Controls */}
          <div className="space-y-4">
            {/* Phase & Timer Control Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center space-y-4 shadow-lg">
              <span className="text-xs font-black text-amber-400 uppercase tracking-wider block">
                {state.memoryPhase === 'SHOW' ? '⏱️ COUNTDOWN MENGINGAT (10S)' : '⏱️ COUNTDOWN JAWABAN (15S)'}
              </span>
              
              <div className="text-5xl font-black font-mono text-amber-300">
                {state.memoryTimerSeconds}s
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => onUpdateState({
                    isMemoryTimerRunning: true,
                    memoryPhase: 'SHOW',
                    memoryTimerSeconds: 10
                  })}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3 rounded-xl shadow transition text-xs flex items-center justify-center space-x-2"
                >
                  <Play className="w-4 h-4" />
                  <span>MULAI MENGINGAT 10S</span>
                </button>

                <button
                  onClick={() => onUpdateState({
                    memoryPhase: 'HIDDEN',
                    isMemoryTimerRunning: true,
                    memoryTimerSeconds: 15
                  })}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold py-3 rounded-xl shadow transition text-xs flex items-center justify-center space-x-2"
                >
                  <EyeOff className="w-4 h-4" />
                  <span>SEMBUNYIKAN & TIMER JAWAB (15S)</span>
                </button>

                {/* Pass turn to next team & restart 15s countdown */}
                <button
                  onClick={() => {
                    const currentIndex = safeTeams.findIndex(t => t.id === selectedTeam.id);
                    const nextTeam = safeTeams[(currentIndex + 1) % safeTeams.length] || safeTeams[0] || selectedTeam;
                    onUpdateState({
                      selectedTeamId: nextTeam.id,
                      memoryPhase: 'HIDDEN',
                      isMemoryTimerRunning: true,
                      memoryTimerSeconds: 15
                    });
                  }}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 rounded-xl shadow transition text-xs flex items-center justify-center space-x-2 border border-indigo-400/30"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>⚡ OPER KE TIM LAIN (RESTART TIMER 15S)</span>
                </button>

                {/* Reveal both objects and answer */}
                <button
                  onClick={() => onUpdateState({
                    memoryPhase: 'REVEAL',
                    showAnswer: true,
                    isMemoryTimerRunning: false
                  })}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-3 rounded-xl shadow transition text-xs flex items-center justify-center space-x-2 border border-blue-400/30"
                >
                  <Eye className="w-4 h-4" />
                  <span>🔓 BUKA GAMBAR & JAWABAN BENAR</span>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => onUpdateState({
                      isMemoryTimerRunning: !state.isMemoryTimerRunning
                    })}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold py-2.5 rounded-xl text-xs transition flex items-center justify-center space-x-1"
                  >
                    {state.isMemoryTimerRunning ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
                    <span>{state.isMemoryTimerRunning ? 'PAUSE' : 'MULAI'}</span>
                  </button>

                  <button
                    onClick={() => onUpdateState({
                      memoryPhase: 'SHOW',
                      memoryTimerSeconds: 10,
                      isMemoryTimerRunning: false,
                      showAnswer: false
                    })}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>RESET LEVEL</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Award Points Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <span className="text-xs font-extrabold text-slate-300 uppercase block border-b border-slate-800 pb-2">
                PILIH TIM & BERIKAN POIN
              </span>

              <div className="grid grid-cols-2 gap-2">
                {safeTeams.map((t, idx) => (
                  <button
                    key={t.id ? `${t.id}-${idx}` : `team-${idx}`}
                    onClick={() => onUpdateState({ selectedTeamId: t.id })}
                    className={`p-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 border ${
                      selectedTeam.id === t.id
                        ? 'bg-slate-800 border-white text-white ring-2 ring-white/40'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.color || '#3b82f6' }} />
                    <span className="truncate">{t.name || 'TIM'}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => onAdjustScore(selectedTeam.id, currentLevel?.poin || 10)}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3 rounded-xl shadow-lg transition flex items-center justify-center space-x-2 text-xs"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>BENAR (+{currentLevel?.poin || 10} POIN - {selectedTeam.name || 'TIM'})</span>
              </button>

              <button
                onClick={() => onAdjustScore(selectedTeam.id, -10)}
                className="w-full bg-red-950 hover:bg-red-900 border border-red-800 text-red-300 font-bold py-2.5 rounded-xl transition flex items-center justify-center space-x-2 text-xs"
              >
                <XCircle className="w-4 h-4" />
                <span>SALAH (-10 POIN - {selectedTeam.name || 'TIM'})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
