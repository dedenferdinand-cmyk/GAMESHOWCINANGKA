import React, { useState } from 'react';
import { GameState, QuestionGambar, Team } from '../../types';
import { 
  Image as ImageIcon, 
  Play, 
  Pause, 
  RotateCcw, 
  Eye, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Trash2, 
  Edit3, 
  Sparkles, 
  Save 
} from 'lucide-react';

interface TebakGambarOperatorProps {
  state: GameState;
  questions: QuestionGambar[];
  teams: Team[];
  onUpdateState: (partial: Partial<GameState>) => void;
  onAdjustScore: (teamId: string, amount: number) => void;
  onSaveQuestion: (question: QuestionGambar) => void;
  onDeleteQuestion: (id: string) => void;
}

export const TebakGambarOperator: React.FC<TebakGambarOperatorProps> = ({
  state,
  questions,
  teams = [],
  onUpdateState,
  onAdjustScore,
  onSaveQuestion,
  onDeleteQuestion
}) => {
  const currentIdx = state.currentQuestionIndexGambar;
  const currentQ = questions[currentIdx] || questions[0] || { poin: 10 };
  const safeTeams = (teams || []).filter(Boolean);
  const selectedTeam = (safeTeams.find(t => t.id === state.selectedTeamId)) || safeTeams[0] || { id: 'red', name: 'TIM', color: '#ef4444', score: 0 };

  const [isEditing, setIsEditing] = useState(false);
  const [formQuestion, setFormQuestion] = useState<QuestionGambar>(
    currentQ || {
      id: 'custom-' + Date.now(),
      nomor: questions.length + 1,
      pertanyaan: '',
      gambarUrl: '',
      jawaban: '',
      kategori: 'Umum',
      poin: 10
    }
  );

  const revealedTiles = Array.isArray(state.puzzleRevealedTiles) ? state.puzzleRevealedTiles : [];

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      onUpdateState({
        currentQuestionIndexGambar: currentIdx + 1,
        showAnswer: false,
        countdownSeconds: 15,
        isTimerRunning: false,
        puzzleRevealedTiles: []
      });
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      onUpdateState({
        currentQuestionIndexGambar: currentIdx - 1,
        showAnswer: false,
        countdownSeconds: 15,
        isTimerRunning: false,
        puzzleRevealedTiles: []
      });
    }
  };

  const handleRevealOneTile = () => {
    const unrevealed = Array.from({ length: 16 }, (_, i) => i).filter(i => !revealedTiles.includes(i));
    if (unrevealed.length === 0) return;
    const randomChoice = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    onUpdateState({ puzzleRevealedTiles: [...revealedTiles, randomChoice] });
  };

  const handleRevealAllTiles = () => {
    onUpdateState({ puzzleRevealedTiles: Array.from({ length: 16 }, (_, i) => i) });
  };

  const handleCoverAllTiles = () => {
    onUpdateState({ puzzleRevealedTiles: [] });
  };

  const handleToggleTile = (idx: number) => {
    if (revealedTiles.includes(idx)) {
      onUpdateState({ puzzleRevealedTiles: revealedTiles.filter(i => i !== idx) });
    } else {
      onUpdateState({ puzzleRevealedTiles: [...revealedTiles, idx] });
    }
  };

  const handleCreateNew = () => {
    const newQ: QuestionGambar = {
      id: 'g-' + Date.now(),
      nomor: questions.length + 1,
      pertanyaan: 'Apakah nama objek pada gambar ini?',
      gambarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      jawaban: 'JAWABAN BARU',
      kategori: 'Agustusan',
      poin: 10
    };
    setFormQuestion(newQ);
    setIsEditing(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveQuestion(formQuestion);
    setIsEditing(false);
  };

  return (
    <div id="tebak-gambar-operator" className="space-y-6 select-none">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xl">🎯</span>
            <h2 className="text-xl font-black text-white">GAME SHOW 1 — TEBAK GAMBAR</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Soal {currentIdx + 1} dari {questions.length} • Gambar besar & countdown 15 detik
          </p>
        </div>

        {/* Question Selector Slider */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-700 transition"
            title="Soal Sebelumnya"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-black px-3 py-2 bg-slate-950 rounded-xl border border-slate-800 text-amber-400 font-mono">
            SOAL {currentQ?.nomor || currentIdx + 1}
          </span>

          <button
            onClick={handleNext}
            disabled={currentIdx === questions.length - 1}
            className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-700 transition"
            title="Soal Berikutnya"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            onClick={handleCreateNew}
            className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-3 py-2 rounded-xl transition flex items-center space-x-1"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Soal</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      {currentQ && !isEditing && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Question Preview Box */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-extrabold text-red-400 uppercase bg-red-950 px-2.5 py-0.5 rounded-full border border-red-900">
                KATEGORI: {currentQ.kategori}
              </span>
              <span className="text-xs font-extrabold text-amber-400">
                NILAI: {currentQ.poin} POIN
              </span>
            </div>

            {/* Image Preview Container with Interactive Puzzle Grid */}
            <div className="relative aspect-video rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center group">
              <img
                src={currentQ.gambarUrl}
                alt={currentQ.pertanyaan}
                className="w-full h-full object-cover transition-all"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=800&q=80';
                }}
              />

              {/* 4x4 Interactive Puzzle Overlay */}
              {!state.showAnswer && (
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-1 p-1 bg-slate-950/20">
                  {Array.from({ length: 16 }).map((_, idx) => {
                    const isRevealed = revealedTiles.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleToggleTile(idx)}
                        className={`relative flex items-center justify-center transition-all duration-300 rounded-lg overflow-hidden group ${
                          isRevealed
                            ? 'bg-transparent border border-emerald-500/30 hover:border-amber-400'
                            : 'border border-slate-700 shadow-md opacity-95 hover:opacity-100'
                        }`}
                        title={isRevealed ? `Potongan #${idx + 1} Terbuka (Klik untuk Tutup)` : `Klik untuk Buka Potongan #${idx + 1}`}
                      >
                        {!isRevealed ? (
                          <div className="w-full h-full flex flex-col relative">
                            <div className="h-1/2 w-full bg-red-600" />
                            <div className="h-1/2 w-full bg-white" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="w-5 h-5 rounded-full bg-slate-950/80 border border-amber-400 text-amber-300 font-black font-mono text-[10px] flex items-center justify-center group-hover:scale-125 transition">
                                {idx + 1}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-[10px] text-emerald-400/80 group-hover:opacity-100 opacity-60 font-bold font-mono bg-slate-950/80 px-1 rounded">
                            ✓ #{idx + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full border border-slate-700 z-10">
                SOAL #{currentQ.nomor}
              </div>
            </div>

            {/* Question Text */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center space-y-2">
              <p className="text-sm sm:text-base font-extrabold text-white">
                "{currentQ.pertanyaan}"
              </p>

              {/* Reveal Answer Box */}
              <div className="pt-2">
                {state.showAnswer ? (
                  <div className="bg-emerald-950/80 border-2 border-emerald-500 p-3 rounded-xl text-emerald-300 font-black text-lg animate-pulse">
                    JAWABAN: {currentQ.jawaban}
                  </div>
                ) : (
                  <button
                    onClick={() => onUpdateState({ showAnswer: true })}
                    className="w-full bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/50 py-2.5 rounded-xl font-bold text-xs transition flex items-center justify-center space-x-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>KLIK UNTUK TAMPILKAN JAWABAN</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Operator Controls */}
          <div className="space-y-4">
            {/* Puzzle Grid Control Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>KONTROL PUZZLE GAMBAR</span>
                </span>
                <span className="text-[11px] font-mono font-bold text-slate-300 bg-slate-950 px-2 py-0.5 rounded-full border border-slate-800">
                  {revealedTiles.length} / 16 Terbuka
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <button
                  onClick={handleRevealOneTile}
                  disabled={revealedTiles.length >= 16}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold py-2.5 rounded-xl text-xs shadow transition flex items-center justify-center space-x-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                  <span>BUKA 1 POTONGAN ACAK</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleRevealAllTiles}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold py-2 rounded-xl text-xs transition"
                  >
                    Buka Semua
                  </button>
                  <button
                    onClick={handleCoverAllTiles}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold py-2 rounded-xl text-xs transition"
                  >
                    Tutup Semua
                  </button>
                </div>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase">COUNTDOWN WAKTU</span>
              <div className="text-5xl font-black font-mono text-amber-400 py-2">
                {state.countdownSeconds}s
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    if (!state.isTimerRunning && state.countdownSeconds <= 0) {
                      onUpdateState({ isTimerRunning: true, countdownSeconds: 15 });
                    } else {
                      onUpdateState({ isTimerRunning: !state.isTimerRunning });
                    }
                  }}
                  className={`py-2.5 rounded-xl font-black text-xs transition flex items-center justify-center space-x-1 ${
                    state.isTimerRunning
                      ? 'bg-amber-600 text-black hover:bg-amber-500'
                      : 'bg-emerald-600 text-white hover:bg-emerald-500'
                  }`}
                >
                  {state.isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{state.isTimerRunning ? 'PAUSE' : 'MULAI'}</span>
                </button>

                <button
                  onClick={() => onUpdateState({ countdownSeconds: 15, isTimerRunning: false })}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>RESET 15S</span>
                </button>
              </div>
            </div>

            {/* Grading Box */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <span className="text-xs font-extrabold text-slate-300 uppercase block border-b border-slate-800 pb-2">
                PILIH TIM & BERIKAN POIN
              </span>

              {/* Team Selector */}
              <div className="grid grid-cols-2 gap-2">
                {safeTeams.map((t, idx) => (
                  <button
                    key={t.id ? `${t.id}-${idx}` : `team-${idx}`}
                    onClick={() => onUpdateState({ selectedTeamId: t.id })}
                    className={`p-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 border ${
                      selectedTeam.id === t.id
                        ? 'bg-slate-800 border-white text-white ring-2 ring-white/40'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color || '#3b82f6' }} />
                    <span className="truncate">{t.name || 'TIM'}</span>
                  </button>
                ))}
              </div>

              {/* Grading Action Buttons */}
              <button
                onClick={() => onAdjustScore(selectedTeam.id, currentQ?.poin || 10)}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3 rounded-xl shadow-lg transition flex items-center justify-center space-x-2 text-xs"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>BENAR (+{currentQ?.poin || 10} POIN - {selectedTeam.name || 'TIM'})</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onAdjustScore(selectedTeam.id, -10)}
                  className="bg-red-950 hover:bg-red-900 border border-red-800 text-red-300 font-bold py-2.5 rounded-xl transition flex items-center justify-center space-x-1 text-xs"
                >
                  <XCircle className="w-4 h-4" />
                  <span>SALAH (-10 POIN)</span>
                </button>

                <button
                  onClick={() => onUpdateState({ showAnswer: !state.showAnswer })}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold py-2.5 rounded-xl transition flex items-center justify-center space-x-1 text-xs"
                >
                  <Eye className="w-4 h-4" />
                  <span>{state.showAnswer ? 'TUTUP JAWABAN' : 'BUKA JAWABAN'}</span>
                </button>
              </div>
            </div>

            {/* Edit Question Trigger */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setFormQuestion(currentQ);
                  setIsEditing(true);
                }}
                className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold py-2 rounded-xl transition flex items-center justify-center space-x-1"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Soal Ini</span>
              </button>

              <button
                onClick={() => onDeleteQuestion(currentQ.id)}
                className="p-2 bg-red-950/60 hover:bg-red-900 text-red-400 border border-red-800/60 rounded-xl transition"
                title="Hapus Soal"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit or Create Question Form */}
      {isEditing && (
        <form onSubmit={handleSaveForm} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-extrabold text-white text-base">
              {formQuestion?.id && typeof formQuestion.id === 'string' && formQuestion.id.startsWith('g-') ? 'Tambah Soal Gambar Baru' : 'Edit Soal Gambar'}
            </h3>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Batal
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-bold mb-1">Nomor Soal</label>
              <input
                type="number"
                value={formQuestion.nomor ?? 1}
                onChange={(e) => setFormQuestion({ ...formQuestion, nomor: parseInt(e.target.value, 10) || 1 })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1">Kategori</label>
              <input
                type="text"
                value={formQuestion.kategori || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, kategori: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-400 font-bold mb-1">Teks Pertanyaan</label>
              <input
                type="text"
                value={formQuestion.pertanyaan || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, pertanyaan: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-400 font-bold mb-1">URL Gambar (http/https)</label>
              <input
                type="url"
                value={formQuestion.gambarUrl || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, gambarUrl: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1">Jawaban Benar</label>
              <input
                type="text"
                value={formQuestion.jawaban || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, jawaban: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1">Poin</label>
              <input
                type="number"
                value={formQuestion.poin ?? 10}
                onChange={(e) => setFormQuestion({ ...formQuestion, poin: parseInt(e.target.value, 10) || 10 })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                required
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center space-x-1"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Soal</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
