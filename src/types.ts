export type AppMode = 'welcome' | 'operator' | 'projector';

export type GameRound = 'WELCOME' | 'TEBAK_GAMBAR' | 'TEBAK_LAGU' | 'MEMORY' | 'SCOREBOARD' | 'FINAL';

export interface Team {
  id: string; // 'red' | 'blue' | 'green' | 'yellow'
  name: string;
  color: string; // hex or tailwind class
  badgeColor: string;
  borderColor: string;
  score: number;
}

export interface QuestionGambar {
  id: string;
  nomor: number;
  pertanyaan: string;
  gambarUrl: string;
  jawaban: string;
  kategori: string;
  poin: number;
}

export interface QuestionLagu {
  id: string;
  nomor: number;
  judul: string;
  audioUrl: string; // Sample audio / instrumen (5 detik) atau Youtube URL
  fullVideoUrl?: string; // File Video MP4 atau Audio Full / Youtube URL
  sampleStartSecond?: number; // Detik mulai untuk sampel (default 0)
  sampleEndSecond?: number; // Detik selesai untuk sampel (default 5 atau 10)
  lirik?: string; // Teks lirik lagu lengkap
  jawaban: string;
  poin: number;
  hint?: string;
  notes?: string; // Melodic notes for synth playback fallback
}

export interface MemoryObject {
  id: string;
  emoji: string;
  nama: string;
  kategori: 'makanan' | 'benda' | 'kemerdekaan' | 'hewan' | 'kendaraan';
}

export interface MemoryLevel {
  id: string;
  levelNumber: number;
  namaLevel: string;
  objekList: MemoryObject[];
  pertanyaan: string;
  jawaban: string;
  poin: number;
}

export interface GameHistoryLog {
  id: string;
  waktu: string;
  ronde: string;
  nomorSoal: string;
  tim: string;
  poin: number;
  totalSkor: number;
}

export interface GameState {
  currentRound: GameRound;
  currentQuestionIndexGambar: number;
  currentQuestionIndexLagu: number;
  currentMemoryLevelIndex: number;
  
  showAnswer: boolean;
  isPlayingAudio: boolean;
  isPlayingFullMedia?: boolean;
  audioTimeRemaining: number;
  
  // Timers
  countdownSeconds: number;
  isTimerRunning: boolean;
  
  // Memory challenge state
  memoryPhase: 'SHOW' | 'HIDDEN' | 'REVEAL'; // SHOW = 10s display, HIDDEN = ask question, REVEAL = show answer
  memoryTimerSeconds: number;
  isMemoryTimerRunning: boolean;
  
  // Scoreboard / Winner state
  lastScoredTeamId: string | null;
  lastPointsAdded: number | null;
  scoreAnimationKey: number;

  // Active Selected Team in Operator view for quick grading
  selectedTeamId: string | null;
  
  // Puzzle state for Tebak Gambar
  puzzleRevealedTiles: number[]; // indices of revealed puzzle tiles (0 to 15)

  // Meta
  lastUpdated: number;
}

export interface FullAppData {
  teams: Team[];
  gambarQuestions: QuestionGambar[];
  laguQuestions: QuestionLagu[];
  memoryLevels: MemoryLevel[];
  historyLogs: GameHistoryLog[];
  state: GameState;
  appsScriptUrl: string;
}
