import React, { useState, useEffect, useRef } from 'react';
import { AppMode, GameRound, FullAppData, GameState, Team, QuestionGambar, QuestionLagu, MemoryLevel, GameHistoryLog } from './types';
import { loadLocalData, saveLocalData, subscribeToSync, pushToGoogleSheets, fetchFromGoogleSheets, sanitizeTeams } from './lib/syncService';
import { INITIAL_APP_DATA } from './lib/defaultData';
import { playCorrectSound, playWrongSound, playTickSound, playTimesUpSound } from './lib/soundEffects';

import { HeaderBar } from './components/HeaderBar';
import { OpeningScreen } from './components/OpeningScreen';
import { ProjectorView } from './components/Projector/ProjectorView';
import { Sidebar, OperatorTab } from './components/Operator/Sidebar';
import { DashboardView } from './components/Operator/DashboardView';
import { TebakGambarOperator } from './components/Operator/TebakGambarOperator';
import { TebakLaguOperator } from './components/Operator/TebakLaguOperator';
import { MemoryOperator } from './components/Operator/MemoryOperator';
import { TeamsOperator } from './components/Operator/TeamsOperator';
import { SettingsOperator } from './components/Operator/SettingsOperator';
import { ResultsOperator } from './components/Operator/ResultsOperator';
import { GuideAndAppsScript } from './components/Operator/GuideAndAppsScript';
import { ScoreboardWidget } from './components/ScoreboardWidget';
import { WinnerModal } from './components/WinnerModal';

export default function App() {
  const [appMode, setAppMode] = useState<AppMode>('welcome');
  const [operatorTab, setOperatorTab] = useState<OperatorTab>('dashboard');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Core App Data State
  const [appData, setAppData] = useState<FullAppData>(() => loadLocalData());

  // Check URL parameters on mount (?mode=operator or ?mode=projector)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const modeParam = params.get('mode');
      if (modeParam === 'operator') {
        setAppMode('operator');
      } else if (modeParam === 'projector') {
        setAppMode('projector');
      }
    }
  }, []);

  // Realtime Sync Subscription across tabs/windows
  useEffect(() => {
    const unsubscribe = subscribeToSync((syncedData) => {
      setAppData(syncedData);
    });
    return () => unsubscribe();
  }, []);

  // Periodic Google Sheets Polling (if Apps Script URL exists, poll every 3 seconds)
  useEffect(() => {
    if (!appData.appsScriptUrl) return;

    const interval = setInterval(async () => {
      const res = await fetchFromGoogleSheets(appData.appsScriptUrl);
      if (res.success && res.data) {
        setAppData(prev => {
          const sanitizedTeams = sanitizeTeams(res.data?.teams || prev.teams);
          const newGambar = Array.isArray(res.data?.gambarQuestions) && res.data.gambarQuestions.length > 0
            ? res.data.gambarQuestions
            : prev.gambarQuestions;
          const newLagu = Array.isArray(res.data?.laguQuestions) && res.data.laguQuestions.length > 0
            ? res.data.laguQuestions
            : prev.laguQuestions;
          const newMemory = Array.isArray(res.data?.memoryLevels) && res.data.memoryLevels.length > 0
            ? res.data.memoryLevels
            : prev.memoryLevels;

          return {
            ...prev,
            ...(res.data as any),
            teams: sanitizedTeams,
            gambarQuestions: newGambar,
            laguQuestions: newLagu,
            memoryLevels: newMemory,
            state: {
              ...(prev?.state || {}),
              ...(res.data?.state || {})
            }
          };
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [appData.appsScriptUrl]);

  // General Game Timer Countdown Interval (15s timer for Tebak Gambar / Tebak Lagu)
  useEffect(() => {
    if (!appData?.state?.isTimerRunning) return;

    const timer = setInterval(() => {
      setAppData((prev) => {
        if (!prev?.state) return prev;
        const currentSec = prev.state.countdownSeconds;
        if (currentSec <= 1) {
          if (soundEnabled) playTimesUpSound();
          return {
            ...prev,
            state: {
              ...prev.state,
              countdownSeconds: 0,
              isTimerRunning: false
            }
          };
        }
        if (soundEnabled && currentSec <= 5) {
          playTickSound();
        }
        return {
          ...prev,
          state: {
            ...prev.state,
            countdownSeconds: currentSec - 1
          }
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [appData?.state?.isTimerRunning, soundEnabled]);

  // Memory Challenge Timer Countdown Interval (10s for SHOW, 15s for HIDDEN answer phase)
  useEffect(() => {
    if (!appData?.state?.isMemoryTimerRunning) return;

    const timer = setInterval(() => {
      setAppData((prev) => {
        if (!prev?.state) return prev;
        const currentSec = prev.state.memoryTimerSeconds;
        if (currentSec <= 1) {
          if (soundEnabled) playTimesUpSound();

          // If current phase is SHOW, automatically hide objects and start 15s answer countdown
          if (prev.state.memoryPhase === 'SHOW') {
            return {
              ...prev,
              state: {
                ...prev.state,
                memoryPhase: 'HIDDEN',
                memoryTimerSeconds: 15,
                isMemoryTimerRunning: true
              }
            };
          }

          // If current phase is HIDDEN, answer timer reached 0s
          return {
            ...prev,
            state: {
              ...prev.state,
              memoryTimerSeconds: 0,
              isMemoryTimerRunning: false
            }
          };
        }
        if (soundEnabled) playTickSound();
        return {
          ...prev,
          state: {
            ...prev.state,
            memoryTimerSeconds: currentSec - 1
          }
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [appData?.state?.isMemoryTimerRunning, soundEnabled]);

  // Effect for Tebak Lagu Audio Sample Countdown Timer
  useEffect(() => {
    if (!appData?.state?.isPlayingAudio) return;

    const audioTimer = setInterval(() => {
      setAppData((prev) => {
        if (!prev?.state?.isPlayingAudio) return prev;
        const currentSec = prev.state.audioTimeRemaining ?? 0;
        const nextSec = currentSec - 1;
        if (nextSec <= 0) {
          return {
            ...prev,
            state: {
              ...prev.state,
              isPlayingAudio: false,
              audioTimeRemaining: 0
            }
          };
        }
        return {
          ...prev,
          state: {
            ...prev.state,
            audioTimeRemaining: nextSec
          }
        };
      });
    }, 1000);

    return () => clearInterval(audioTimer);
  }, [appData?.state?.isPlayingAudio]);

  // Helper to commit state changes & save
  const commitData = (newData: FullAppData, historyLogItem?: GameHistoryLog) => {
    const sanitizedData: FullAppData = {
      ...newData,
      teams: sanitizeTeams(newData.teams)
    };
    setAppData(sanitizedData);
    saveLocalData(sanitizedData);
    if (sanitizedData.appsScriptUrl) {
      pushToGoogleSheets(sanitizedData, historyLogItem).catch(e => console.warn('Cloud sync error', e));
    }
  };

  const updateState = (partial: Partial<GameState>) => {
    setAppData((prev) => {
      const currentState = prev?.state || {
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
      const updatedData: FullAppData = {
        ...prev,
        state: {
          ...currentState,
          ...partial,
          lastUpdated: Date.now()
        }
      };
      commitData(updatedData);
      return updatedData;
    });
  };

  // Adjust Score for a Team (+10 / -10)
  const handleAdjustScore = (teamId: string, amount: number) => {
    const currentState = appData?.state || INITIAL_APP_DATA.state;
    const teams = appData?.teams || INITIAL_APP_DATA.teams;
    const team = teams.find(t => t && t.id === teamId);
    if (!team) return;

    const updatedTeams = teams.map(t => {
      if (t && t.id === teamId) {
        return { ...t, score: Math.max(0, (t.score || 0) + amount) };
      }
      return t;
    });

    const targetTeamNewScore = updatedTeams.find(t => t && t.id === teamId)?.score || 0;

    // Play Sound Effect
    if (soundEnabled) {
      if (amount > 0) playCorrectSound();
      else playWrongSound();
    }

    // Create log item
    const logItem: GameHistoryLog = {
      id: 'log-' + Date.now(),
      waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      ronde: currentState.currentRound,
      nomorSoal: `Soal #${currentState.currentRound === 'TEBAK_GAMBAR' ? currentState.currentQuestionIndexGambar + 1 : currentState.currentQuestionIndexLagu + 1}`,
      tim: team.name || 'TIM',
      poin: amount,
      totalSkor: targetTeamNewScore
    };

    const updatedData: FullAppData = {
      ...appData,
      teams: updatedTeams,
      historyLogs: [logItem, ...(appData.historyLogs || [])],
      state: {
        ...currentState,
        lastScoredTeamId: teamId,
        lastPointsAdded: amount,
        scoreAnimationKey: Date.now(),
        lastUpdated: Date.now()
      }
    };

    commitData(updatedData, logItem);
  };

  // Next Question Handler
  const handleNextQuestion = () => {
    const currentState = appData?.state || INITIAL_APP_DATA.state;
    if (currentState.currentRound === 'TEBAK_GAMBAR') {
      const nextIdx = Math.min(appData.gambarQuestions.length - 1, currentState.currentQuestionIndexGambar + 1);
      updateState({
        currentQuestionIndexGambar: nextIdx,
        showAnswer: false,
        countdownSeconds: 15,
        isTimerRunning: false,
        puzzleRevealedTiles: []
      });
    } else if (currentState.currentRound === 'TEBAK_LAGU') {
      const nextIdx = Math.min(appData.laguQuestions.length - 1, currentState.currentQuestionIndexLagu + 1);
      updateState({
        currentQuestionIndexLagu: nextIdx,
        showAnswer: false,
        isPlayingAudio: false,
        isPlayingFullMedia: false
      });
    } else if (currentState.currentRound === 'MEMORY') {
      const nextIdx = Math.min(appData.memoryLevels.length - 1, currentState.currentMemoryLevelIndex + 1);
      updateState({
        currentMemoryLevelIndex: nextIdx,
        memoryPhase: 'SHOW',
        memoryTimerSeconds: 10,
        isMemoryTimerRunning: false,
        showAnswer: false
      });
    }
  };

  // Reset Game Scores
  const handleResetGame = () => {
    const currentState = appData?.state || INITIAL_APP_DATA.state;
    const resetTeams = (appData.teams || []).map(t => ({ ...t, score: 0 }));
    const updatedData: FullAppData = {
      ...appData,
      teams: resetTeams,
      state: {
        ...currentState,
        currentRound: 'WELCOME',
        lastScoredTeamId: null,
        lastPointsAdded: null,
        lastUpdated: Date.now()
      }
    };
    commitData(updatedData);
  };

  // Mode Selection / Opening Screen
  if (appMode === 'welcome') {
    return (
      <OpeningScreen
        onStartGame={(selectedMode) => {
          setAppMode(selectedMode);
          if (selectedMode === 'operator') {
            updateState({ currentRound: 'TEBAK_GAMBAR' });
          }
        }}
      />
    );
  }

  // Projector View Mode
  if (appMode === 'projector') {
    return (
      <ProjectorView
        state={appData.state}
        teams={appData.teams}
        gambarQuestions={appData.gambarQuestions}
        laguQuestions={appData.laguQuestions}
        memoryLevels={appData.memoryLevels}
        onSwitchMode={(mode) => setAppMode(mode)}
      />
    );
  }

  // Operator View Mode
  return (
    <div id="app-root" className="min-h-screen bg-slate-950 text-white flex flex-col font-sans select-none">
      {/* Top Header Bar */}
      <HeaderBar
        appMode={appMode}
        setAppMode={setAppMode}
        currentRound={appData.state.currentRound}
        setCurrentRound={(round) => updateState({ currentRound: round })}
        appsScriptUrl={appData.appsScriptUrl}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          activeTab={operatorTab}
          setActiveTab={setOperatorTab}
          currentRound={appData.state.currentRound}
          setCurrentRound={(round) => updateState({ currentRound: round })}
        />

        {/* Main Workspace Area */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-950">
          <div className="max-w-6xl mx-auto space-y-6">
            {operatorTab === 'dashboard' && (
              <DashboardView
                state={appData.state}
                teams={appData.teams}
                onUpdateState={updateState}
                onAdjustScore={handleAdjustScore}
                onNextQuestion={handleNextQuestion}
                onResetGame={handleResetGame}
                onSelectRound={(round) => updateState({ currentRound: round })}
                totalGambar={appData.gambarQuestions.length}
                totalLagu={appData.laguQuestions.length}
                totalMemory={appData.memoryLevels.length}
              />
            )}

            {operatorTab === 'tebak_gambar' && (
              <TebakGambarOperator
                state={appData.state}
                questions={appData.gambarQuestions}
                teams={appData.teams}
                onUpdateState={updateState}
                onAdjustScore={handleAdjustScore}
                onSaveQuestion={(q) => {
                  const exists = appData.gambarQuestions.some(item => item.id === q.id);
                  const updatedQ = exists
                    ? appData.gambarQuestions.map(item => item.id === q.id ? q : item)
                    : [...appData.gambarQuestions, q];
                  commitData({ ...appData, gambarQuestions: updatedQ });
                }}
                onDeleteQuestion={(id) => {
                  const updatedQ = appData.gambarQuestions.filter(item => item.id !== id);
                  commitData({
                    ...appData,
                    gambarQuestions: updatedQ,
                    state: { ...appData.state, currentQuestionIndexGambar: 0 }
                  });
                }}
              />
            )}

            {operatorTab === 'tebak_lagu' && (
              <TebakLaguOperator
                state={appData.state}
                questions={appData.laguQuestions}
                teams={appData.teams}
                onUpdateState={updateState}
                onAdjustScore={handleAdjustScore}
                soundEnabled={soundEnabled}
                onSaveQuestion={(q) => {
                  const exists = appData.laguQuestions.some(item => item.id === q.id);
                  const updatedQ = exists
                    ? appData.laguQuestions.map(item => item.id === q.id ? q : item)
                    : [...appData.laguQuestions, q];
                  commitData({ ...appData, laguQuestions: updatedQ });
                }}
                onDeleteQuestion={(id) => {
                  const updatedQ = appData.laguQuestions.filter(item => item.id !== id);
                  commitData({
                    ...appData,
                    laguQuestions: updatedQ,
                    state: { ...appData.state, currentQuestionIndexLagu: 0 }
                  });
                }}
              />
            )}

            {operatorTab === 'memory' && (
              <MemoryOperator
                state={appData.state}
                levels={appData.memoryLevels}
                teams={appData.teams}
                onUpdateState={updateState}
                onAdjustScore={handleAdjustScore}
              />
            )}

            {operatorTab === 'scoreboard' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h2 className="text-xl font-black text-white">🏆 SCOREBOARD REALTIME</h2>
                    <p className="text-xs text-slate-400">Papan Skor Utama 4 Tim Kp Cinangka</p>
                  </div>
                  <button
                    onClick={() => updateState({ currentRound: 'FINAL' })}
                    className="bg-amber-500 hover:bg-amber-400 text-black font-extrabold px-4 py-2 rounded-xl text-xs shadow transition"
                  >
                    Buka Podium Juara (Final)
                  </button>
                </div>

                <ScoreboardWidget
                  teams={appData.teams}
                  lastScoredTeamId={appData.state.lastScoredTeamId}
                  lastPointsAdded={appData.state.lastPointsAdded}
                  scoreAnimationKey={appData.state.scoreAnimationKey}
                  onAdjustScore={handleAdjustScore}
                  selectedTeamId={appData.state.selectedTeamId}
                  onSelectTeam={(id) => updateState({ selectedTeamId: id })}
                />
              </div>
            )}

            {operatorTab === 'peserta' && (
              <TeamsOperator
                teams={appData.teams}
                onUpdateTeams={(updatedTeams) => {
                  commitData({ ...appData, teams: updatedTeams });
                }}
                onResetGame={handleResetGame}
              />
            )}

            {operatorTab === 'pengaturan' && (
              <SettingsOperator
                data={appData}
                onUpdateData={(newData) => commitData(newData)}
              />
            )}

            {operatorTab === 'hasil' && (
              <ResultsOperator
                logs={appData.historyLogs}
                onClearLogs={() => commitData({ ...appData, historyLogs: [] })}
              />
            )}

            {operatorTab === 'panduan' && (
              <GuideAndAppsScript />
            )}
          </div>
        </main>
      </div>

      {/* Winner Podium Overlay Modal if Final */}
      {appData.state.currentRound === 'FINAL' && (
        <WinnerModal
          teams={appData.teams}
          onClose={() => updateState({ currentRound: 'SCOREBOARD' })}
          onResetGame={handleResetGame}
          soundEnabled={soundEnabled}
        />
      )}
    </div>
  );
}
