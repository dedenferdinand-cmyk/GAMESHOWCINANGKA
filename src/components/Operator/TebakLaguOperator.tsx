import React, { useState, useRef, useEffect } from 'react';
import { GameState, QuestionLagu, Team } from '../../types';
import { playSongMelody, stopSongMelody } from '../../lib/soundEffects';
import { isYouTubeUrl, getYouTubeVideoId, getYouTubeEmbedUrl } from '../../lib/youtubeUtils';
import { 
  Music, 
  Play, 
  Square, 
  Eye, 
  EyeOff,
  RotateCcw,
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Radio, 
  Volume2,
  Upload,
  FileVideo,
  FileAudio,
  FileText,
  Check,
  Video,
  Youtube,
  Clock
} from 'lucide-react';

interface TebakLaguOperatorProps {
  state: GameState;
  questions: QuestionLagu[];
  teams: Team[];
  onUpdateState: (partial: Partial<GameState>) => void;
  onAdjustScore: (teamId: string, amount: number) => void;
  onSaveQuestion: (question: QuestionLagu) => void;
  onDeleteQuestion: (id: string) => void;
  soundEnabled: boolean;
}

export const TebakLaguOperator: React.FC<TebakLaguOperatorProps> = ({
  state,
  questions,
  teams = [],
  onUpdateState,
  onAdjustScore,
  onSaveQuestion,
  onDeleteQuestion,
  soundEnabled
}) => {
  const currentIdx = state.currentQuestionIndexLagu;
  const currentQ = questions[currentIdx] || questions[0] || { poin: 10 };
  const safeTeams = (teams || []).filter(Boolean);
  const selectedTeam = (safeTeams.find(t => t.id === state.selectedTeamId)) || safeTeams[0] || { id: 'red', name: 'TIM', color: '#ef4444', score: 0 };

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [formQuestion, setFormQuestion] = useState<QuestionLagu>(
    currentQ || {
      id: 'song-' + Date.now(),
      nomor: questions.length + 1,
      judul: '',
      audioUrl: '',
      jawaban: '',
      poin: 10,
      hint: ''
    }
  );

  // Keep formQuestion updated when selecting a different question or opening edit
  useEffect(() => {
    if (currentQ) {
      setFormQuestion({
        ...currentQ,
        sampleStartSecond: currentQ.sampleStartSecond ?? 0,
        sampleEndSecond: currentQ.sampleEndSecond ?? ((currentQ.sampleStartSecond ?? 0) + 5)
      });
    }
  }, [currentQ?.id, currentIdx, isEditing]);

  // File upload handlers for MP4/Video, Sample Audio, and Lyrics Text
  const handleUploadFullMedia = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        const songName = file.name.replace(/\.[^/.]+$/, "").toUpperCase();
        setFormQuestion(prev => ({
          ...prev,
          fullVideoUrl: result,
          judul: prev.judul || songName,
          jawaban: prev.jawaban || songName
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadSampleAudio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setFormQuestion(prev => ({ ...prev, audioUrl: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadLyrics = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setFormQuestion(prev => ({ ...prev, lirik: result }));
      }
    };
    reader.readAsText(file);
  };

  const handlePlayAudio = () => {
    if (!currentQ) return;
    stopSongMelody();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    const startSec = Math.max(0, currentQ.sampleStartSecond ?? 0);
    const endSec = Math.max(startSec + 1, currentQ.sampleEndSecond ?? (startSec + 5));
    const durationSec = Math.max(1, endSec - startSec);

    onUpdateState({
      isPlayingAudio: true,
      isPlayingFullMedia: false,
      showAnswer: false, // Hide answer during sample guessing
      audioTimeRemaining: durationSec
    });

    const sampleUrl = currentQ?.audioUrl || currentQ?.fullVideoUrl;

    if (soundEnabled) {
      if (sampleUrl && isYouTubeUrl(sampleUrl)) {
        // YouTube embed handles startSec to endSec automatically on Projector view
      } else if (sampleUrl && typeof sampleUrl === 'string' && (sampleUrl.startsWith('http') || sampleUrl.startsWith('data:'))) {
        const audio = new Audio(sampleUrl);
        audioRef.current = audio;
        audio.onloadedmetadata = () => {
          audio.currentTime = startSec;
          audio.play().catch(e => console.warn('Audio play error', e));
        };
        try {
          audio.currentTime = startSec;
          audio.play().catch(e => console.warn('Audio play error', e));
        } catch (e) {
          console.warn('Audio play/seek error', e);
        }
      } else {
        playSongMelody(currentQ.notes || 'default', () => {
          onUpdateState({ isPlayingAudio: false, audioTimeRemaining: 0 });
        }, false);
      }
    }
  };

  const handlePlayFullAudio = () => {
    if (!currentQ) return;
    stopSongMelody();
    if (audioRef.current) {
      audioRef.current.pause();
    }

    onUpdateState({
      isPlayingAudio: false,
      isPlayingFullMedia: true,
      showAnswer: true, // Automatically reveal answer when playing full song/video!
      audioTimeRemaining: 0
    });

    if (soundEnabled) {
      const fullUrl = currentQ?.fullVideoUrl || currentQ?.audioUrl;
      if (fullUrl && isYouTubeUrl(fullUrl)) {
        // YouTube video/audio plays live on Projector screen
      } else if (fullUrl && typeof fullUrl === 'string' && (fullUrl.startsWith('http') || fullUrl.startsWith('data:'))) {
        const audio = new Audio(fullUrl);
        audioRef.current = audio;
        audio.play().catch(e => console.warn('Audio play error', e));
        audio.onended = () => {
          onUpdateState({ isPlayingFullMedia: false });
        };
      } else {
        playSongMelody(currentQ.notes || 'default', () => {
          onUpdateState({ isPlayingFullMedia: false });
        }, true /* isFullLength */);
      }
    }
  };

  const handleStopAudio = () => {
    stopSongMelody();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    onUpdateState({ isPlayingAudio: false, isPlayingFullMedia: false, audioTimeRemaining: 0 });
  };

  const handleResetState = () => {
    stopSongMelody();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    onUpdateState({
      isPlayingAudio: false,
      isPlayingFullMedia: false,
      showAnswer: false,
      audioTimeRemaining: 0
    });
  };

  const handleNext = () => {
    stopSongMelody();
    if (currentIdx < questions.length - 1) {
      onUpdateState({
        currentQuestionIndexLagu: currentIdx + 1,
        showAnswer: false,
        isPlayingAudio: false
      });
    }
  };

  const handlePrev = () => {
    stopSongMelody();
    if (currentIdx > 0) {
      onUpdateState({
        currentQuestionIndexLagu: currentIdx - 1,
        showAnswer: false,
        isPlayingAudio: false
      });
    }
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanFullUrl = (formQuestion.fullVideoUrl || '').trim();
    const cleanAudioUrl = (formQuestion.audioUrl || '').trim();
    const startSec = Math.max(0, parseInt(String(formQuestion.sampleStartSecond ?? 0), 10) || 0);
    const endSec = Math.max(startSec + 1, parseInt(String(formQuestion.sampleEndSecond ?? (startSec + 5)), 10) || (startSec + 5));

    const savedQ = {
      ...formQuestion,
      fullVideoUrl: cleanFullUrl,
      audioUrl: cleanAudioUrl,
      sampleStartSecond: startSec,
      sampleEndSecond: endSec
    };

    onSaveQuestion(savedQ);
    setIsEditing(false);
  };

  return (
    <div id="tebak-lagu-operator" className="space-y-6 select-none">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xl">🎵</span>
            <h2 className="text-xl font-black text-white">GAME SHOW 2 — TEBAK LAGU</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Soal {currentIdx + 1} dari {questions.length} • Pemutaran Audio Melodi / File 5 Detik
          </p>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-white disabled:opacity-40 hover:bg-slate-700 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-black px-3 py-2 bg-slate-950 rounded-xl border border-slate-800 text-amber-400 font-mono">
            LAGU #{currentQ?.nomor || currentIdx + 1}
          </span>

          <button
            onClick={handleNext}
            disabled={currentIdx === questions.length - 1}
            className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-white disabled:opacity-40 hover:bg-slate-700 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => {
              setFormQuestion({
                id: 'song-' + Date.now(),
                nomor: questions.length + 1,
                judul: 'Lagu Daerah / Wajib',
                audioUrl: '',
                jawaban: 'JUDUL LAGU',
                poin: 10,
                hint: 'Lagu Kemerdekaan'
              });
              setIsEditing(true);
            }}
            className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-3 py-2 rounded-xl transition flex items-center space-x-1"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Lagu</span>
          </button>
        </div>
      </div>

      {/* Main Player & Controls */}
      {currentQ && !isEditing && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Audio Stage */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl text-center">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-black text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-900">
                NILAI: {currentQ.poin} POIN
              </span>
              <span className="text-xs text-slate-400 font-medium flex items-center space-x-1">
                {isYouTubeUrl(currentQ.fullVideoUrl || currentQ.audioUrl) ? (
                  <span className="text-red-400 font-bold flex items-center gap-1">
                    <Youtube className="w-4 h-4 inline" /> Media YouTube Active
                  </span>
                ) : currentQ.audioUrl || currentQ.fullVideoUrl ? (
                  '🔊 File Audio / Video Upload'
                ) : (
                  '🎹 Synthesizer Melodi Vokal'
                )}
              </span>
            </div>

            {/* Audio Wave Visualizer or YouTube Player Box */}
            {(() => {
              const fullUrl = (currentQ.fullVideoUrl || '').trim();
              const audioUrl = (currentQ.audioUrl || '').trim();
              const startSec = currentQ.sampleStartSecond ?? 0;
              const endSec = currentQ.sampleEndSecond ?? (startSec + 5);
              const durationSec = Math.max(1, endSec - startSec);

              const activeUrl = state.isPlayingFullMedia ? (fullUrl || audioUrl) : (audioUrl || fullUrl);
              const hasYouTube = isYouTubeUrl(activeUrl);

              if (hasYouTube) {
                const shouldAutoplay = state.isPlayingAudio || state.isPlayingFullMedia;
                
                // When sample is playing (isPlayingAudio), strictly HIDE video on operator view to prevent video exposure and audio overlap
                if (state.isPlayingAudio) {
                  return (
                    <div className="bg-slate-950 p-6 rounded-2xl border-2 border-amber-500/80 space-y-3 flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 rounded-full bg-red-600/30 border-2 border-red-500 flex items-center justify-center animate-bounce shadow-lg shadow-red-600/30">
                        <Music className="w-8 h-8 text-amber-400" />
                      </div>
                      <p className="text-amber-300 font-black text-sm tracking-wide">
                        🔒 VIDEO DITUTUP TOTAL SAAT SAMPLING AUDIO
                      </p>
                      <p className="text-slate-300 text-xs font-mono bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                        ⏱️ Detik {startSec}s ➔ {endSec}s ({state.audioTimeRemaining}s tersisa)
                      </p>
                      <p className="text-[11px] text-slate-400 italic">
                        Visual video disembunyikan di Proyektor & Operator agar judul lagu tidak bocor ke peserta.
                      </p>
                    </div>
                  );
                }

                // For full playback, display the YouTube preview video player
                const embedUrl = getYouTubeEmbedUrl(activeUrl, state.isPlayingFullMedia, 0);
                return (
                  <div className="bg-slate-950 p-4 rounded-2xl border-2 border-red-600/70 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-red-400 border-b border-slate-800 pb-2">
                      <span className="flex items-center space-x-1.5">
                        <Youtube className="w-4 h-4 text-red-500 inline" />
                        <span>PREVIEW PLAYER YOUTUBE OPERATOR</span>
                      </span>
                      {state.isPlayingFullMedia && (
                        <span className="bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-full animate-pulse">
                          ● LIVE PLAYING (FULL VIDEO)
                        </span>
                      )}
                    </div>
                    {embedUrl && (
                      <div className="relative w-full pt-[52%] bg-black rounded-xl overflow-hidden shadow-inner">
                        <iframe
                          key={`op-${activeUrl}-${state.isPlayingFullMedia ? 'play' : 'stop'}`}
                          src={embedUrl}
                          title="Operator YouTube Preview"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="absolute top-0 left-0 w-full h-full border-0 rounded-xl"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>💡 Pemutaran Full Video + Vokal</span>
                      <span className="text-amber-300 font-mono font-bold">Proyektor Video: {state.isPlayingFullMedia ? 'DITAMPILKAN' : 'DISEMBUNYIKAN'}</span>
                    </div>
                  </div>
                );
              }

              return (
                <div className="py-8 bg-slate-950 rounded-2xl border border-slate-800 space-y-4 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 ${
                    state.isPlayingAudio
                      ? 'bg-red-600 border-white animate-bounce shadow-2xl shadow-red-600/50'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}>
                    <Music className={`w-10 h-10 ${state.isPlayingAudio ? 'text-white' : 'text-slate-500'}`} />
                  </div>

                  {/* Animated Wave Bars */}
                  <div className="flex items-center space-x-1.5 h-10">
                    {[12, 24, 36, 18, 28, 40, 20, 32, 16, 28, 38, 22].map((height, i) => (
                      <span
                        key={i}
                        className={`w-2 rounded-full transition-all duration-300 ${
                          state.isPlayingAudio ? 'bg-amber-400 animate-pulse' : 'bg-slate-800'
                        }`}
                        style={{
                          height: state.isPlayingAudio ? `${Math.max(12, (height * (i % 3 + 1)) % 40)}px` : '8px'
                        }}
                      />
                    ))}
                  </div>

                  <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                    {state.isPlayingAudio ? `🎵 MEMUTAR SAMPLE INSTRUMEN (DETIK ${startSec} S/D ${endSec})...` : 'TEBAK LAGU — SIAP DIPUTAR'}
                  </p>

                  {currentQ.hint && (
                    <p className="text-xs text-amber-400/90 italic bg-slate-900 px-4 py-1 rounded-full border border-slate-800">
                      Petunjuk: {currentQ.hint}
                    </p>
                  )}
                </div>
              );
            })()}

            {/* Quick Setting Detik Sample */}
            {!state.isPlayingAudio && !state.isPlayingFullMedia && (
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center space-x-2 text-amber-300 font-bold">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Potongan Sample (Detik):</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center space-x-1">
                    <span className="text-slate-400 text-[11px]">Mulai:</span>
                    <input
                      type="number"
                      min="0"
                      value={currentQ.sampleStartSecond ?? 0}
                      onChange={(e) => {
                        const startVal = Math.max(0, parseInt(e.target.value, 10) || 0);
                        const currentEnd = currentQ.sampleEndSecond ?? (startVal + 5);
                        const endVal = Math.max(startVal + 1, currentEnd);
                        onSaveQuestion({
                          ...currentQ,
                          sampleStartSecond: startVal,
                          sampleEndSecond: endVal
                        });
                      }}
                      className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-amber-300 font-mono text-xs font-bold text-center"
                    />
                    <span className="text-slate-400 text-[11px]">s</span>
                  </div>

                  <div className="flex items-center space-x-1">
                    <span className="text-slate-400 text-[11px]">Selesai:</span>
                    <input
                      type="number"
                      min="1"
                      value={currentQ.sampleEndSecond ?? ((currentQ.sampleStartSecond ?? 0) + 5)}
                      onChange={(e) => {
                        const currentStart = currentQ.sampleStartSecond ?? 0;
                        const endVal = Math.max(currentStart + 1, parseInt(e.target.value, 10) || (currentStart + 1));
                        onSaveQuestion({
                          ...currentQ,
                          sampleEndSecond: endVal
                        });
                      }}
                      className="w-16 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-amber-300 font-mono text-xs font-bold text-center"
                    />
                    <span className="text-slate-400 text-[11px]">s</span>
                  </div>

                  <span className="bg-amber-950/80 text-amber-300 px-2.5 py-1 rounded-lg border border-amber-900 font-mono font-bold text-[11px]">
                    ⏱️ Durasi: {Math.max(1, (currentQ.sampleEndSecond ?? ((currentQ.sampleStartSecond ?? 0) + 5)) - (currentQ.sampleStartSecond ?? 0))} Detik
                  </span>
                </div>
              </div>
            )}

            {/* Play, Reset & Stop Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              {!state.isPlayingAudio && !state.isPlayingFullMedia ? (
                <>
                  <button
                    onClick={handlePlayAudio}
                    className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-extrabold px-5 py-3.5 rounded-xl shadow-xl transition flex items-center justify-center space-x-2 text-xs"
                    title="Putar potongan melodi instrumen (video disembunyikan di proyektor)"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>PLAY SAMPLE ({currentQ.sampleStartSecond ?? 0}s ➔ {currentQ.sampleEndSecond ?? ((currentQ.sampleStartSecond ?? 0) + 5)}s)</span>
                  </button>

                  <button
                    onClick={handlePlayFullAudio}
                    className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold px-5 py-3.5 rounded-xl shadow-xl transition flex items-center justify-center space-x-2 text-xs"
                    title="Putar video/audio penuh & tampilkan video di proyektor untuk bernyanyi bersama"
                  >
                    <Music className="w-4 h-4 text-black" />
                    <span>PUTAR FULL LAGU + VIDEO</span>
                  </button>

                  <button
                    onClick={handleResetState}
                    className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-3.5 rounded-xl border border-slate-700 transition flex items-center justify-center space-x-2 text-xs"
                    title="Reset media dan sembunyikan jawaban"
                  >
                    <RotateCcw className="w-4 h-4 text-amber-400" />
                    <span>RESET TAMPILAN</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={handleStopAudio}
                  className="w-full sm:w-auto bg-red-600 hover:bg-red-500 text-white font-extrabold px-8 py-3.5 rounded-xl shadow-xl transition flex items-center justify-center space-x-2 text-xs"
                >
                  <Square className="w-4 h-4 fill-white" />
                  <span>STOP AUDIO / VIDEO</span>
                </button>
              )}
            </div>

            {/* Answer Display Section */}
            <div className="pt-2">
              {state.showAnswer ? (
                <div className="space-y-2">
                  <div className="bg-emerald-950/90 border-2 border-emerald-500 p-4 rounded-2xl text-emerald-300 font-black text-xl animate-pulse text-center">
                    JUDUL LAGU: {currentQ.jawaban}
                  </div>
                  <button
                    onClick={handleResetState}
                    className="w-full bg-red-950/90 hover:bg-red-900 text-red-200 border border-red-500/60 py-2.5 rounded-xl font-extrabold text-xs transition flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <EyeOff className="w-4 h-4 text-red-400" />
                    <span>🔒 TUTUP JAWABAN & RESET TAMPILAN PROYEKTOR</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => onUpdateState({ showAnswer: true })}
                  className="w-full bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/50 py-3 rounded-xl font-bold text-xs transition flex items-center justify-center space-x-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>TAMPILKAN JAWABAN (JUDUL LAGU)</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Operator Grading */}
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
              <span className="text-xs font-extrabold text-slate-300 uppercase block border-b border-slate-800 pb-2">
                PILIH TIM PEMENANG
              </span>

              <div className="grid grid-cols-2 gap-2">
                {safeTeams.map((t, idx) => (
                  <button
                    key={t.id ? `${t.id}-${idx}` : `team-${idx}`}
                    onClick={() => onUpdateState({ selectedTeamId: t.id })}
                    className={`p-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 border ${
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

            {/* Direct Quick Upload Button & Edit / Delete Song Question */}
            <div className="space-y-2">
              <label className="cursor-pointer bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-lg transition flex items-center justify-center space-x-2 border border-emerald-400/40">
                <Video className="w-4 h-4 text-amber-300" />
                <span>📁 UPLOAD FILE VIDEO MP4 / AUDIO LANGSUNG</span>
                <input
                  type="file"
                  accept="video/*,audio/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file || !currentQ) return;
                    const reader = new FileReader();
                    reader.onload = (evt) => {
                      const res = evt.target?.result as string;
                      if (res) {
                        onSaveQuestion({
                          ...currentQ,
                          fullVideoUrl: res
                        });
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </label>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setFormQuestion(currentQ);
                    setIsEditing(true);
                  }}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold py-2 rounded-xl transition flex items-center justify-center space-x-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Lagu Ini</span>
                </button>

                <button
                  onClick={() => onDeleteQuestion(currentQ.id)}
                  className="p-2 bg-red-950/60 hover:bg-red-900 text-red-400 border border-red-800/60 rounded-xl transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Form */}
      {isEditing && (
        <form onSubmit={handleSaveForm} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-extrabold text-white text-base border-b border-slate-800 pb-3">
            {formQuestion?.id && typeof formQuestion.id === 'string' && formQuestion.id.startsWith('song-') ? 'Tambah Soal Lagu Baru' : 'Edit Soal Lagu'}
          </h3>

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
              <label className="block text-slate-400 font-bold mb-1">Judul / Nama Lagu</label>
              <input
                type="text"
                value={formQuestion.judul || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, judul: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1">Jawaban (Judul Lagu Benar)</label>
              <input
                type="text"
                value={formQuestion.jawaban || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, jawaban: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                required
              />
            </div>

            {/* Versi 1: Full MP4 / Video / Audio / Link YouTube */}
            <div className="md:col-span-2 bg-slate-950/80 p-4 rounded-xl border border-emerald-800/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-emerald-400 font-extrabold flex items-center space-x-2">
                  <FileVideo className="w-4 h-4 text-emerald-400" />
                  <span>1. Link YouTube / File Video MP4 (Lagu Asli + Vokal)</span>
                </label>
                <label className="cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-3 py-1.5 rounded-lg text-xs shadow transition flex items-center space-x-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  <span>PILIH FILE MP4 DARI KOMPUTER</span>
                  <input
                    type="file"
                    accept="video/*,audio/*,.mp4,.webm,.mp3"
                    onChange={handleUploadFullMedia}
                    className="hidden"
                  />
                </label>
              </div>

              <p className="text-[11px] text-slate-400">
                Tempel link YouTube (misal: <code className="text-amber-300">https://www.youtube.com/watch?v=...</code> atau <code className="text-amber-300">https://youtu.be/...</code>) atau pilih file video `.mp4` dari komputer Anda. Video/audio akan tayang di layar proyektor saat lagu diputar.
              </p>

              {formQuestion.fullVideoUrl && (
                <div className="flex items-center justify-between bg-emerald-950/60 border border-emerald-800 p-2.5 rounded-lg text-xs">
                  <span className="text-emerald-300 font-mono font-bold truncate max-w-[80%] flex items-center space-x-2">
                    {isYouTubeUrl(formQuestion.fullVideoUrl) ? (
                      <>
                        <Youtube className="w-4 h-4 text-red-500 inline shrink-0" />
                        <span>✓ Link YouTube Terdeteksi (ID: {getYouTubeVideoId(formQuestion.fullVideoUrl)})</span>
                      </>
                    ) : (
                      <span>✓ File Terpasang: {formQuestion.fullVideoUrl.startsWith('data:') ? 'Video / Audio Ter-upload dari Komputer' : formQuestion.fullVideoUrl}</span>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFormQuestion({ ...formQuestion, fullVideoUrl: '' })}
                    className="text-red-400 hover:text-red-300 font-bold text-xs"
                  >
                    Hapus
                  </button>
                </div>
              )}

              <input
                type="text"
                value={formQuestion.fullVideoUrl || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, fullVideoUrl: e.target.value })}
                placeholder="Tempel URL YouTube (https://www.youtube.com/watch?v=...) atau URL file MP4..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-300 font-mono text-[11px]"
              />
            </div>

            {/* Versi 2: Sample Audio / Link YouTube Sample / MP3 */}
            <div className="md:col-span-2 bg-slate-950/80 p-4 rounded-xl border border-amber-800/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-amber-400 font-extrabold flex items-center space-x-2">
                  <FileAudio className="w-4 h-4 text-amber-400" />
                  <span>2. Link YouTube / File Audio Sample (Instrumen 5 Detik)</span>
                </label>
                <label className="cursor-pointer bg-amber-600 hover:bg-amber-500 text-black font-extrabold px-3 py-1.5 rounded-lg text-xs shadow transition flex items-center space-x-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  <span>PILIH FILE SAMPLE (MP3)</span>
                  <input
                    type="file"
                    accept="audio/*,.mp3,.wav"
                    onChange={handleUploadSampleAudio}
                    className="hidden"
                  />
                </label>
              </div>

              <p className="text-[11px] text-slate-400">
                Tempel link YouTube atau upload file MP3 potongan instrumen untuk tebakan. Jika dikosongkan, sistem akan otomatis menggunakan melodi synth bawaan.
              </p>

              {formQuestion.audioUrl && (
                <div className="flex items-center justify-between bg-amber-950/60 border border-amber-800 p-2.5 rounded-lg text-xs">
                  <span className="text-amber-300 font-mono font-bold truncate max-w-[80%] flex items-center space-x-2">
                    {isYouTubeUrl(formQuestion.audioUrl) ? (
                      <>
                        <Youtube className="w-4 h-4 text-red-500 inline shrink-0" />
                        <span>✓ Link YouTube Terdeteksi sebagai Sample (ID: {getYouTubeVideoId(formQuestion.audioUrl)})</span>
                      </>
                    ) : (
                      <span>✓ Sample Terpasang: {formQuestion.audioUrl.startsWith('data:') ? 'Sample Audio Ter-upload dari Komputer' : formQuestion.audioUrl}</span>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFormQuestion({ ...formQuestion, audioUrl: '' })}
                    className="text-red-400 hover:text-red-300 font-bold text-xs"
                  >
                    Hapus
                  </button>
                </div>
              )}

              <input
                type="text"
                value={formQuestion.audioUrl || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, audioUrl: e.target.value })}
                placeholder="Tempel URL YouTube atau link MP3 manual..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-300 font-mono text-[11px]"
              />
            </div>

            {/* Versi 2.1: Cut/Trim Detik Mulai dan Detik Selesai Sample */}
            <div className="md:col-span-2 bg-slate-950/80 p-4 rounded-xl border border-amber-500/50 space-y-3">
              <label className="block text-amber-300 font-extrabold text-xs flex items-center space-x-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Pengaturan Detik Sample Lagu (Cut / Trim Waktu Potongan)</span>
              </label>
              <p className="text-[11px] text-slate-400">
                Atur posisi waktu pada YouTube / MP3 yang ingin diputar saat Operator menekan tombol <strong>PLAY SAMPLE</strong>. Video akan disembunyikan di layar Proyektor pada fase ini (peserta hanya mendengar audio).
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] text-slate-300 font-bold mb-1">Detik Mulai (Start Second)</label>
                  <input
                    type="number"
                    min="0"
                    value={formQuestion.sampleStartSecond ?? 0}
                    onChange={(e) => setFormQuestion({ ...formQuestion, sampleStartSecond: Math.max(0, parseInt(e.target.value, 10) || 0) })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-amber-300 font-mono text-xs font-bold"
                    placeholder="0"
                  />
                  <span className="text-[10px] text-slate-500">Misal: 30 (mulai detik ke-30)</span>
                </div>
                <div>
                  <label className="block text-[11px] text-slate-300 font-bold mb-1">Detik Selesai (End Second)</label>
                  <input
                    type="number"
                    min="1"
                    value={formQuestion.sampleEndSecond ?? 5}
                    onChange={(e) => setFormQuestion({ ...formQuestion, sampleEndSecond: Math.max(1, parseInt(e.target.value, 10) || 5) })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-amber-300 font-mono text-xs font-bold"
                    placeholder="5"
                  />
                  <span className="text-[10px] text-slate-500">Misal: 35 (selesai detik ke-35)</span>
                </div>
              </div>
              <div className="bg-slate-900/90 p-2 rounded-lg text-[11px] text-amber-400 font-mono border border-slate-800 flex justify-between items-center">
                <span>⏱️ Durasi Potongan Sample: {Math.max(1, (formQuestion.sampleEndSecond ?? 5) - (formQuestion.sampleStartSecond ?? 0))} Detik</span>
                <span className="text-slate-400">({formQuestion.sampleStartSecond ?? 0}s ➔ {formQuestion.sampleEndSecond ?? 5}s)</span>
              </div>
            </div>

            {/* Teks Lirik Lagu + Text Uploader */}
            <div className="md:col-span-2 bg-slate-950/80 p-4 rounded-xl border border-blue-800/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-blue-400 font-extrabold flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span>3. Teks Lirik Lagu (Tampil di Layar Proyektor / Karaoke)</span>
                </label>
                <label className="cursor-pointer bg-blue-600 hover:bg-blue-500 text-white font-extrabold px-3 py-1.5 rounded-lg text-xs shadow transition flex items-center space-x-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  <span>UPLOAD FILE LIRIK (.TXT)</span>
                  <input
                    type="file"
                    accept=".txt,.lrc,.srt,text/plain"
                    onChange={handleUploadLyrics}
                    className="hidden"
                  />
                </label>
              </div>

              <p className="text-[11px] text-slate-400">
                Upload file `.txt` lirik lagu dari komputer atau ketik langsung pada kotak di bawah. Lirik akan ditampilkan besar & jelas di layar proyektor saat video/lagu diputar.
              </p>

              <textarea
                rows={5}
                value={formQuestion.lirik || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, lirik: e.target.value })}
                placeholder="Ketik atau upload lirik lagu di sini...&#10;Baris 1&#10;Baris 2"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-white font-sans text-xs leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-bold mb-1">Petunjuk / Hint</label>
              <input
                type="text"
                value={formQuestion.hint || ''}
                onChange={(e) => setFormQuestion({ ...formQuestion, hint: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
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
              <span>Simpan Lagu</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
