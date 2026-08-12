import React from 'react';
import { GameState, Team, QuestionGambar, QuestionLagu, MemoryLevel, AppMode } from '../../types';
import { ScoreboardWidget } from '../ScoreboardWidget';
import { WinnerModal } from '../WinnerModal';
import { IndonesianFlag } from '../IndonesianFlag';
import { Maximize, Sliders, Home, Music, Clock } from 'lucide-react';
import { isYouTubeUrl, getYouTubeEmbedUrl } from '../../lib/youtubeUtils';

interface ProjectorViewProps {
  state: GameState;
  teams: Team[];
  gambarQuestions: QuestionGambar[];
  laguQuestions: QuestionLagu[];
  memoryLevels: MemoryLevel[];
  onSwitchMode?: (mode: AppMode) => void;
}

export const ProjectorView: React.FC<ProjectorViewProps> = ({
  state,
  teams = [],
  gambarQuestions = [],
  laguQuestions = [],
  memoryLevels = [],
  onSwitchMode
}) => {
  const safeState = state || {
    currentRound: 'WELCOME',
    selectedTeamId: 'team-1',
    currentQuestionIndexGambar: 0,
    puzzleRevealedTiles: [],
    currentQuestionIndexLagu: 0,
    currentMemoryLevelIndex: 0,
    memoryPhase: 'SHOW',
    memoryTimerSeconds: 10,
    isMemoryTimerRunning: false,
    showAnswer: false,
    isPlayingAudio: false,
    isPlayingFullMedia: false,
    audioTimeRemaining: 5,
    countdownSeconds: 15,
    isTimerRunning: false,
    lastScoredTeamId: null,
    lastPointsAdded: null,
    scoreAnimationKey: 0,
    lastUpdated: Date.now()
  };

  const currentGambar = (gambarQuestions && gambarQuestions[safeState.currentQuestionIndexGambar]) || gambarQuestions[0];
  const currentLagu = (laguQuestions && laguQuestions[safeState.currentQuestionIndexLagu]) || laguQuestions[0];
  const currentMemory = (memoryLevels && memoryLevels[safeState.currentMemoryLevelIndex]) || memoryLevels[0];

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => console.error(err));
    } else {
      document.exitFullscreen().catch(err => console.error(err));
    }
  };

  return (
    <div id="projector-view" className="min-h-screen bg-slate-950 text-white flex flex-col justify-between p-6 md:p-10 select-none overflow-hidden relative font-sans">
      {/* Background Patriotic Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/30 via-slate-950 to-slate-950 pointer-events-none" />

      {/* Floating Mode Switcher & Fullscreen Trigger Controls (Subtle & Low Opacity) */}
      <div className="fixed bottom-2 right-2 z-50 flex items-center space-x-1.5 opacity-20 hover:opacity-100 transition-opacity bg-slate-950/90 border border-slate-800 p-1.5 rounded-xl shadow-2xl backdrop-blur">
        {onSwitchMode && (
          <>
            <button
              onClick={() => onSwitchMode('operator')}
              className="bg-red-600/80 hover:bg-red-600 text-white font-extrabold px-2.5 py-1 rounded-lg text-[11px] flex items-center space-x-1 shadow transition"
              title="Kembali ke Mode Operator Panitia"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Operator</span>
            </button>

            <button
              onClick={() => onSwitchMode('welcome')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold p-1 rounded-lg transition"
              title="Kembali ke Halaman Utama"
            >
              <Home className="w-3.5 h-3.5" />
            </button>
          </>
        )}

        <button
          onClick={toggleFullscreen}
          className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white p-1 rounded-lg transition"
          title="Toggle Fullscreen Proyektor"
        >
          <Maximize className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Top Header Banner for Projector */}
      <header className="w-full flex items-center justify-between border-b-2 border-red-800/60 pb-4 z-10">
        <div className="flex items-center space-x-3">
          <IndonesianFlag className="w-10 h-6 md:w-12 md:h-8" />
          <div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tight text-white uppercase drop-shadow">
              CINANGKA GAME SHOW
            </h1>
            <p className="text-xs md:text-sm font-bold text-red-400 tracking-wider uppercase">
              HUT KEMERDEKAAN RI KE-81 • KP. CINANGKA DESA WARGALUYU
            </p>
          </div>
        </div>

        {/* Current Round Badge */}
        <div className="bg-red-950/90 border-2 border-red-600 px-5 py-2 rounded-2xl shadow-xl flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-amber-400 animate-ping" />
          <span className="font-extrabold text-sm md:text-lg text-white uppercase tracking-wider flex items-center space-x-2">
            {safeState.currentRound === 'TEBAK_GAMBAR' && <span>🎯 TEBAK GAMBAR</span>}
            {safeState.currentRound === 'TEBAK_LAGU' && <span>🎵 TEBAK LAGU</span>}
            {safeState.currentRound === 'MEMORY' && <span>🧠 MEMORY CHALLENGE</span>}
            {safeState.currentRound === 'SCOREBOARD' && <span>🏆 SCOREBOARD</span>}
            {safeState.currentRound === 'FINAL' && <span>🥇 FINAL PODIUM</span>}
            {safeState.currentRound === 'WELCOME' && (
              <span className="flex items-center space-x-2">
                <IndonesianFlag className="w-5 h-3 inline" />
                <span>SELAMAT DATANG</span>
              </span>
            )}
          </span>
        </div>
      </header>

      {/* Main Content Arena based on Round */}
      <main className="my-auto py-6 z-10 w-full max-w-7xl mx-auto space-y-6">
        {/* ROUND 1: TEBAK GAMBAR */}
        {safeState.currentRound === 'TEBAK_GAMBAR' && currentGambar && (
          <div className="space-y-6 text-center">
            {/* Question Info Bar */}
            <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 px-6 py-3 rounded-2xl shadow-lg">
              <span className="text-sm md:text-lg font-black text-amber-400 font-mono">
                SOAL #{currentGambar.nomor} — {currentGambar.kategori.toUpperCase()}
              </span>

              {/* Giant Countdown Badge */}
              <div className="flex items-center space-x-3 bg-amber-500/20 border-2 border-amber-500 px-5 py-1.5 rounded-2xl">
                <Clock className="w-6 h-6 text-amber-400 animate-spin" />
                <span className="text-3xl md:text-4xl font-black font-mono text-amber-300">
                  {safeState.countdownSeconds}s
                </span>
              </div>

              <span className="text-sm md:text-lg font-black text-emerald-400">
                NILAI: {currentGambar.poin} POIN
              </span>
            </div>

            {/* Giant Image Container with Puzzle Grid Overlay */}
            <div className="relative aspect-[16/9] max-h-[520px] mx-auto rounded-3xl bg-slate-900 border-4 border-slate-800 overflow-hidden shadow-2xl flex items-center justify-center">
              <img
                src={currentGambar.gambarUrl}
                alt={currentGambar.pertanyaan}
                className="w-full h-full object-contain bg-black"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=800&q=80';
                }}
              />

              {/* Interactive 4x4 Puzzle Grid Overlay */}
              {!safeState.showAnswer && (
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-1 p-1 bg-slate-950/20">
                  {Array.from({ length: 16 }).map((_, idx) => {
                    const isRevealed = Array.isArray(safeState.puzzleRevealedTiles) && safeState.puzzleRevealedTiles.includes(idx);
                    return (
                      <div
                        key={idx}
                        className={`relative transition-all duration-500 rounded-lg overflow-hidden ${
                          isRevealed
                            ? 'opacity-0 pointer-events-none scale-90'
                            : 'opacity-100 shadow-xl'
                        }`}
                      >
                        {!isRevealed && (
                          <div className="w-full h-full flex flex-col relative border border-slate-700/80 rounded-lg overflow-hidden shadow-lg">
                            {/* Top half Red (Merah) */}
                            <div className="h-1/2 w-full bg-red-600" />
                            {/* Bottom half White (Putih) */}
                            <div className="h-1/2 w-full bg-white" />
                            {/* Center Tile Number Badge */}
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-slate-950/85 border-2 border-amber-400 text-amber-300 font-black font-mono text-xs md:text-base flex items-center justify-center shadow-2xl">
                                {idx + 1}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Question Text */}
            <div className="bg-slate-900/90 border-2 border-slate-800 p-6 rounded-3xl shadow-2xl space-y-3">
              <h2 className="text-2xl md:text-4xl font-black text-white leading-snug">
                "{currentGambar.pertanyaan}"
              </h2>

              {/* Reveal Answer Box */}
              {safeState.showAnswer && (
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-black text-2xl md:text-4xl p-4 rounded-2xl shadow-2xl animate-bounce border-2 border-white">
                  JAWABAN: {currentGambar.jawaban}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ROUND 2: TEBAK LAGU */}
        {safeState.currentRound === 'TEBAK_LAGU' && currentLagu && (
          <div className="space-y-6 text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 px-6 py-3 rounded-2xl">
              <span className="text-base md:text-xl font-black text-amber-400 font-mono">
                SOAL LAGU #{currentLagu.nomor}
              </span>
              <span className="text-base md:text-xl font-black text-emerald-400">
                {currentLagu.poin} POIN
              </span>
            </div>

            {/* Video Player or Audio Stage */}
            {(() => {
              const fullUrl = typeof currentLagu?.fullVideoUrl === 'string' ? currentLagu.fullVideoUrl.trim() : '';
              const audioUrl = typeof currentLagu?.audioUrl === 'string' ? currentLagu.audioUrl.trim() : '';
              const startSec = currentLagu.sampleStartSecond ?? 0;
              const endSec = currentLagu.sampleEndSecond ?? (startSec + 5);
              
              // Sample Mode takes absolute priority over showAnswer/FullMedia!
              const isSampleMode = safeState.isPlayingAudio;
              const isFullMode = !isSampleMode && (safeState.isPlayingFullMedia || safeState.showAnswer);
              let activeUrl = isFullMode ? (fullUrl || audioUrl) : (audioUrl || fullUrl);
              const hasYouTube = isYouTubeUrl(activeUrl);

              // 1. Full Mode with YouTube: SHOW VIDEO (So contestants can watch & sing along)
              if (isFullMode && hasYouTube) {
                const ytEmbedUrl = getYouTubeEmbedUrl(activeUrl, safeState.isPlayingFullMedia, 0);
                if (ytEmbedUrl) {
                  return (
                    <div className="bg-slate-950 border-4 border-amber-400 rounded-3xl p-4 shadow-2xl space-y-3 overflow-hidden">
                      <div className="relative w-full pt-[56.25%] bg-black rounded-2xl overflow-hidden shadow-2xl">
                        <iframe
                          key={`full-${activeUrl}-${safeState.isPlayingFullMedia ? 'play' : 'stop'}`}
                          src={ytEmbedUrl}
                          title="YouTube Video Player"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="absolute top-0 left-0 w-full h-full border-0 rounded-2xl"
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-2">
                        <p className="text-amber-300 font-black text-xs md:text-sm uppercase tracking-widest flex items-center justify-center gap-2">
                          <span className="animate-pulse">🎬 MEMUTAR VIDEO LAGU FULL:</span>
                          <span className="text-white font-mono">{currentLagu.judul}</span>
                        </p>
                        {safeState.isPlayingFullMedia && (
                          <span className="bg-red-600 text-white font-extrabold text-[10px] uppercase px-3 py-1 rounded-full animate-bounce">
                            ● SEDANG DIPUTAR (SING ALONG)
                          </span>
                        )}
                      </div>
                    </div>
                  );
                }
              }

              // 2. Full Mode with Direct MP4 Video
              const isVideo = typeof fullUrl === 'string' && fullUrl.length > 0 && (
                fullUrl.startsWith('data:video') || 
                fullUrl.endsWith('.mp4') || 
                fullUrl.endsWith('.webm') || 
                fullUrl.includes('video')
              );

              if (isFullMode && fullUrl && isVideo) {
                return (
                  <div className="bg-slate-950 border-4 border-amber-400 rounded-3xl p-3 shadow-2xl space-y-4 overflow-hidden">
                    <video
                      src={fullUrl}
                      autoPlay
                      controls
                      className="w-full max-h-[400px] rounded-2xl shadow-xl object-contain bg-black mx-auto"
                    />
                    <p className="text-amber-300 font-black text-sm uppercase tracking-widest animate-pulse">
                      🎬 MEMUTAR VIDEO MP4 LAGU ASLI (VOKAL)
                    </p>
                  </div>
                );
              }

              // 3. Sample Mode / Guessing Mode (DO NOT SHOW VIDEO FRAME ON PROJECTOR)
              // We mount the YouTube embed iframe in an offscreen invisible container (opacity-0) so audio plays with ZERO video pixels
              const sampleYtEmbed = (safeState.isPlayingAudio && hasYouTube)
                ? getYouTubeEmbedUrl(activeUrl, true, startSec, endSec)
                : null;

              return (
                <div className="bg-slate-900 border-4 border-slate-800 p-8 md:p-10 rounded-3xl shadow-2xl space-y-6 flex flex-col items-center justify-center relative overflow-hidden min-h-[300px]">
                  {/* Invisible Audio-only YouTube Player (100% hidden, 0 video pixels visible) */}
                  {sampleYtEmbed && (
                    <div className="opacity-0 pointer-events-none absolute -top-[9999px] -left-[9999px] w-1 h-1 overflow-hidden">
                      <iframe
                        key={`sample-${activeUrl}-${startSec}-${endSec}`}
                        src={sampleYtEmbed}
                        title="Sample Audio Player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        className="w-1 h-1 border-0"
                      />
                    </div>
                  )}

                  {/* Opaque Solid Visualizer Stage */}
                  <div className="w-full flex flex-col items-center justify-center space-y-6 bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-inner">
                    <div className={`w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center border-4 shadow-2xl transition ${
                      safeState.isPlayingAudio || safeState.isPlayingFullMedia
                        ? 'bg-red-600 border-amber-400 animate-bounce scale-110 shadow-red-600/50'
                        : 'bg-slate-800 border-slate-700 text-slate-500'
                    }`}>
                      <Music className={`w-14 h-14 md:w-16 md:h-16 ${safeState.isPlayingAudio || safeState.isPlayingFullMedia ? 'text-white' : 'text-slate-600'}`} />
                    </div>

                    {/* Wave Animated Bars */}
                    <div className="flex items-center space-x-3 h-12">
                      {[16, 32, 48, 24, 40, 56, 28, 44, 20, 36, 52, 28, 40, 20].map((h, i) => (
                        <span
                          key={i}
                          className={`w-3 rounded-full transition-all duration-300 ${
                            safeState.isPlayingAudio || safeState.isPlayingFullMedia ? 'bg-amber-400 animate-pulse' : 'bg-slate-800'
                          }`}
                          style={{
                            height: (safeState.isPlayingAudio || safeState.isPlayingFullMedia) ? `${Math.max(16, (h * (i % 4 + 1)) % 50)}px` : '10px'
                          }}
                        />
                      ))}
                    </div>

                    <div className="space-y-2 text-center">
                      <h2 className="text-2xl md:text-4xl font-black text-white tracking-wide">
                        {safeState.isPlayingAudio 
                          ? '🎵 MENDENGARKAN SAMPLE INSTRUMEN...' 
                          : safeState.isPlayingFullMedia 
                          ? '🎶 MEMUTAR FULL LAGU + VOKAL...' 
                          : 'SIAPA YANG TAHU JUDUL LAGU INI?'}
                      </h2>

                      {safeState.isPlayingAudio && (
                        <div className="inline-block bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono font-bold text-sm px-4 py-1 rounded-full animate-pulse">
                          ⏱️ POSISI DETIK: {startSec}s ➔ {endSec}s ({safeState.audioTimeRemaining}s Tersisa)
                        </div>
                      )}
                    </div>

                    {currentLagu.hint && !safeState.showAnswer && (
                      <p className="text-base text-amber-300 italic bg-slate-950 px-6 py-2 rounded-full border border-slate-800">
                        Petunjuk: {currentLagu.hint}
                      </p>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Karaoke Lyrics Box on Projector Screen */}
            {(safeState.showAnswer || safeState.isPlayingFullMedia) && currentLagu.lirik && (
              <div className="bg-slate-950/95 border-2 border-red-600/80 p-6 md:p-8 rounded-3xl shadow-2xl space-y-4 text-center">
                <div className="inline-flex items-center space-x-2 bg-red-950 border border-red-700/80 px-4 py-1.5 rounded-full text-red-300 font-extrabold text-xs uppercase tracking-wider">
                  <IndonesianFlag className="w-4 h-2.5" />
                  <span>🎤 LIRIK LAGU / KARAOKE TOGETHER</span>
                </div>

                <div className="text-lg md:text-2xl font-black text-amber-200 leading-relaxed whitespace-pre-line tracking-wide font-sans py-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                  {currentLagu.lirik}
                </div>
              </div>
            )}

            {/* Reveal Answer Banner */}
            {safeState.showAnswer && (
              <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-black text-2xl md:text-4xl p-5 rounded-3xl shadow-2xl border-4 border-white animate-bounce">
                JUDUL LAGU: {currentLagu.jawaban}
              </div>
            )}
          </div>
        )}

        {/* ROUND 3: MEMORY CHALLENGE */}
        {safeState.currentRound === 'MEMORY' && currentMemory && (
          <div className="space-y-6 text-center">
            <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 px-6 py-3 rounded-2xl">
              <span className="text-base md:text-xl font-black text-amber-400 font-mono">
                MEMORY CHALLENGE — {currentMemory.namaLevel.toUpperCase()}
              </span>

              <div className="flex items-center space-x-2 bg-amber-500/20 border-2 border-amber-500 px-5 py-1.5 rounded-2xl">
                <Clock className="w-6 h-6 text-amber-400 animate-spin" />
                <span className="text-xl md:text-2xl font-black font-mono text-amber-300">
                  {safeState.memoryPhase === 'SHOW' ? `MENGINGAT: ${safeState.memoryTimerSeconds}s` : `JAWAB: ${safeState.memoryTimerSeconds}s`}
                </span>
              </div>

              <span className="text-base md:text-xl font-black text-emerald-400">
                {currentMemory.poin} POIN
              </span>
            </div>

            {/* Memory Objects Arena */}
            <div className="bg-slate-900/90 border-4 border-slate-800 p-8 rounded-3xl min-h-[360px] flex flex-col items-center justify-center shadow-2xl">
              {safeState.memoryPhase === 'SHOW' || safeState.memoryPhase === 'REVEAL' ? (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 sm:gap-6 w-full max-w-4xl mx-auto">
                  {currentMemory.objekList.map((obj) => (
                    <div
                      key={obj.id}
                      className="aspect-square bg-slate-950 border-4 border-amber-400/80 rounded-3xl flex flex-col items-center justify-center p-3 shadow-2xl transform hover:scale-110 transition"
                    >
                      <span className="text-5xl sm:text-6xl md:text-7xl">{obj.emoji}</span>
                      <span className="text-xs sm:text-sm font-extrabold text-white mt-2 truncate">
                        {obj.nama}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                /* Hidden Question View with Answer Countdown */
                <div className="space-y-6 py-8">
                  <div className="w-24 h-24 rounded-full bg-amber-500/20 border-4 border-amber-400 text-amber-300 font-black text-4xl flex items-center justify-center mx-auto animate-pulse">
                    ❓
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black text-white max-w-3xl mx-auto leading-tight">
                    "{currentMemory.pertanyaan}"
                  </h2>

                  {/* Prominent Answer Timer Badge */}
                  <div className="inline-flex items-center space-x-3 bg-amber-500/10 border-2 border-amber-500/80 px-6 py-2.5 rounded-2xl shadow-lg">
                    <Clock className="w-6 h-6 text-amber-400 animate-bounce" />
                    <span className="text-xl md:text-2xl font-black font-mono text-amber-300">
                      WAKTU MENJAWAB: {safeState.memoryTimerSeconds} DETIK
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Answer Box */}
            {(safeState.showAnswer || safeState.memoryPhase === 'REVEAL') && (
              <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-black text-2xl md:text-4xl p-5 rounded-3xl shadow-2xl border-4 border-white animate-bounce">
                JAWABAN BENAR: {currentMemory.jawaban}
              </div>
            )}
          </div>
        )}

        {/* ROUND: SCOREBOARD ONLY */}
        {safeState.currentRound === 'SCOREBOARD' && (
          <div className="py-8 space-y-6">
            <h2 className="text-3xl md:text-5xl font-black text-center text-amber-400 uppercase tracking-widest">
              🏆 SCOREBOARD SEMENTARA
            </h2>
            <ScoreboardWidget
              teams={teams}
              lastScoredTeamId={safeState.lastScoredTeamId}
              lastPointsAdded={safeState.lastPointsAdded}
              scoreAnimationKey={safeState.scoreAnimationKey}
              isProjectorMode={true}
            />
          </div>
        )}

        {/* FINAL PODIUM WINNER */}
        {safeState.currentRound === 'FINAL' && (
          <WinnerModal teams={teams} />
        )}
      </main>

      {/* Persistent Bottom Scoreboard Footer on Projector */}
      {safeState.currentRound !== 'SCOREBOARD' && safeState.currentRound !== 'FINAL' && (
        <footer className="w-full pt-4 border-t-2 border-slate-800 z-10">
          <ScoreboardWidget
            teams={teams}
            lastScoredTeamId={safeState.lastScoredTeamId}
            lastPointsAdded={safeState.lastPointsAdded}
            scoreAnimationKey={safeState.scoreAnimationKey}
            isProjectorMode={true}
          />
        </footer>
      )}
    </div>
  );
};
