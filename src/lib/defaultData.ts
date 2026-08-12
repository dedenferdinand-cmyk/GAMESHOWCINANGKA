import { Team, QuestionGambar, QuestionLagu, MemoryLevel, FullAppData } from '../types';

export const DEFAULT_TEAMS: Team[] = [
  {
    id: 'red',
    name: 'TIM MERAH',
    color: '#ef4444',
    badgeColor: 'bg-red-600 text-white',
    borderColor: 'border-red-500',
    score: 0,
  },
  {
    id: 'blue',
    name: 'TIM BIRU',
    color: '#3b82f6',
    badgeColor: 'bg-blue-600 text-white',
    borderColor: 'border-blue-500',
    score: 0,
  },
  {
    id: 'green',
    name: 'TIM HIJAU',
    color: '#22c55e',
    badgeColor: 'bg-green-600 text-white',
    borderColor: 'border-green-500',
    score: 0,
  },
  {
    id: 'yellow',
    name: 'TIM KUNING',
    color: '#eab308',
    badgeColor: 'bg-yellow-500 text-black',
    borderColor: 'border-yellow-500',
    score: 0,
  },
];

export const DEFAULT_GAMBAR_QUESTIONS: QuestionGambar[] = [
  {
    id: 'g1',
    nomor: 1,
    pertanyaan: 'Siapakah nama Tokoh Proklamator Kemerdekaan Indonesia pada foto ini?',
    gambarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    jawaban: 'IR. SOEKARNO',
    kategori: 'Tokoh Bangsa',
    poin: 10,
  },
  {
    id: 'g2',
    nomor: 2,
    pertanyaan: 'Apakah nama makanan khas Jawa Barat berkuah pedas yang sangat populer ini?',
    gambarUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    jawaban: 'SEBLAK',
    kategori: 'Kuliner Nusantara',
    poin: 10,
  },
  {
    id: 'g3',
    nomor: 3,
    pertanyaan: 'Apakah nama lomba tradisional HUT RI yang menggunakan batang pohon bertingkat penuh oli?',
    gambarUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    jawaban: 'PANJAT PINANG',
    kategori: 'Tradisi Agustusan',
    poin: 10,
  },
  {
    id: 'g4',
    nomor: 4,
    pertanyaan: 'Apakah nama monumen bersejarah nasional setinggi 132 meter yang terletak di Jakarta ini?',
    gambarUrl: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=800&q=80',
    jawaban: 'MONAS (MONUMEN NASIONAL)',
    kategori: 'Tempat / Ikon',
    poin: 10,
  },
  {
    id: 'g5',
    nomor: 5,
    pertanyaan: 'Apakah nama tumpukan nasi kuning berbentuk kerucut yang selalu ada saat selamatan/syukuran?',
    gambarUrl: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    jawaban: 'NASI TUMPENG',
    kategori: 'Budaya / Kuliner',
    poin: 10,
  },
  {
    id: 'g6',
    nomor: 6,
    pertanyaan: 'Apakah nama seni pertunjukan wayang tradisional khas Jawa yang menggunakan bayangan layar putih?',
    gambarUrl: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=800&q=80',
    jawaban: 'WAYANG KULIT',
    kategori: 'Seni Budaya',
    poin: 10,
  },
  {
    id: 'g7',
    nomor: 7,
    pertanyaan: 'Apakah nama masakan olahan daging sapi khas Minangkabau yang dinobatkan makanan terlezat dunia?',
    gambarUrl: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    jawaban: 'RENDANG',
    kategori: 'Kuliner Nusantara',
    poin: 10,
  },
  {
    id: 'g8',
    nomor: 8,
    pertanyaan: 'Apakah nama perlombaan khas 17 Agustus yang menguji kecepatan memakan makanan yang digantung?',
    gambarUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80',
    jawaban: 'LOMBA MAKAN KERUPUK',
    kategori: 'Tradisi Agustusan',
    poin: 10,
  },
  {
    id: 'g9',
    nomor: 9,
    pertanyaan: 'Apakah nama burung lambang negara Republik Indonesia yang memegang pita Bhinneka Tunggal Ika?',
    gambarUrl: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
    jawaban: 'BURUNG GARUDA / GARUDA PANCASILA',
    kategori: 'Lambang Negara',
    poin: 10,
  },
  {
    id: 'g10',
    nomor: 10,
    pertanyaan: 'Apakah nama alat musik bambu tradisional khas Jawa Barat yang dimainkan dengan cara digoyangkan?',
    gambarUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    jawaban: 'ANGKLUNG',
    kategori: 'Alat Musik Tradisional',
    poin: 10,
  }
];

export const DEFAULT_LAGU_QUESTIONS: QuestionLagu[] = [
  {
    id: 'l1',
    nomor: 1,
    judul: 'Hari Merdeka (17 Agustus)',
    audioUrl: '',
    fullVideoUrl: '',
    lirik: 'Tujuh belas Agustus tahun empat lima...\nItulah hari kemerdekaan kita!\nHari merdeka nusa dan bangsa,\nHari lahirnya bangsa Indonesia...\nMERDEKA!\nSekali merdeka tetap merdeka,\nSelama hayat masih dikandung badan.\nKita tetap setia tetap sedia,\nMempertahankan Indonesia!\nKita tetap setia tetap sedia,\nMembela negara kita!',
    jawaban: 'HARI MERDEKA (17 AGUSTUS 1945)',
    poin: 10,
    hint: 'Lagu wajib nasional ciptaan H. Mutahar',
    notes: 'hari-merdeka'
  },
  {
    id: 'l2',
    nomor: 2,
    judul: 'Halo-Halo Bandung',
    audioUrl: '',
    fullVideoUrl: '',
    lirik: 'Halo-halo Bandung, Ibu kota Periangan...\nHalo-halo Bandung, Kota kenang-kenangan...\nSudah lama beta, Tidak berjumpa dengan kau...\nSekarang telah menjadi lautan api,\nMari bung rebut kembali!',
    jawaban: 'HALO-HALO BANDUNG',
    poin: 10,
    hint: 'Lagu perjuangan ciptaan Ismail Marzuki tentang Bandung Lautan Api',
    notes: 'halo-halo-bandung'
  },
  {
    id: 'l3',
    nomor: 3,
    judul: 'Garuda Pancasila',
    audioUrl: '',
    fullVideoUrl: '',
    lirik: 'Garuda Pancasila, Akulah pendukungmu...\nPatriot proklamasi, Sedia berkorban untukmu...\nPancasila dasar negara,\nRakyat adil makmur sentosa,\nPribadi bangsaku...\nAyo maju maju, Ayo maju maju, Ayo maju maju!',
    jawaban: 'GARUDA PANCASILA',
    poin: 10,
    hint: 'Lagu ciptaan Sudharnoto tentang lambang negara',
    notes: 'garuda-pancasila'
  },
  {
    id: 'l4',
    nomor: 4,
    judul: 'Indonesia Raya',
    audioUrl: '',
    fullVideoUrl: '',
    lirik: 'Indonesia tanah airku, Tanah tumpah darahku...\nDi sanalah aku berdiri, Jadi pandu ibuku...\nIndonesia kebangsaanku, Bangsa dan tanah airku...\nMarilah kita berseru, Indonesia bersatu!\nHiduplah tanahku, Hiduplah negeriku,\nBangsaku, Rakyatku, semuanya...\nBangunlah jiwanya, Bangunlah badannya,\nUntuk Indonesia Raya!',
    jawaban: 'INDONESIA RAYA',
    poin: 10,
    hint: 'Lagu Kebangsaan Indonesia ciptaan W.R. Soepratman',
    notes: 'indonesia-raya'
  },
  {
    id: 'l5',
    nomor: 5,
    judul: 'Manuk Dadali',
    audioUrl: '',
    fullVideoUrl: '',
    lirik: 'Mesat ngapung luhur jauh di awang-awang...\nMeberkeun jangjangna bangun taya karingrang...\nKukuna ranggoas reujeung pamatukna ngeluk...\nNgapak mega bari hibeur na tarik nyeruntul...\nManuk dadali manuk panggagahna,\nPerlambang sakti Indonesia Jaya!',
    jawaban: 'MANUK DADALI',
    poin: 10,
    hint: 'Lagu daerah Jawa Barat yang mengisahkan kegagahan burung garuda',
    notes: 'default'
  },
  {
    id: 'l6',
    nomor: 6,
    judul: 'Bagimu Negeri (Padamu Negeri)',
    audioUrl: '',
    fullVideoUrl: '',
    lirik: 'Padamu negeri kami berjanji...\nPadamu negeri kami berbakti...\nPadamu negeri kami mengabdi...\nBagimu negeri jiwa raga kami!',
    jawaban: 'BAGIMU NEGERI',
    poin: 10,
    hint: 'Lagu perjuangan ciptaan Kusbini',
    notes: 'default'
  },
  {
    id: 'l7',
    nomor: 7,
    judul: 'Gundul Gundul Pacul',
    audioUrl: '',
    fullVideoUrl: '',
    lirik: 'Gundul gundul pacul cul gembelengan...\nNyunggi nyunggi wakul kul gembelengan...\nWakul glimpang segane dadi sak latar...\nWakul glimpang segane dadi sak latar...',
    jawaban: 'GUNDUL GUNDUL PACUL',
    poin: 10,
    hint: 'Lagu daerah Jawa Tengah ciptaan Sunan Kalijaga',
    notes: 'default'
  },
  {
    id: 'l8',
    nomor: 8,
    judul: 'Yamko Rambe Yamko',
    audioUrl: '',
    fullVideoUrl: '',
    lirik: 'Hee yamko rambe yamko aronawa kombe...\nHee yamko rambe yamko aronawa kombe...\nTeemi gano kibe kubano ko bomeko...\nYamanie buma tifa jawa arawa...\nHongke hongke hongke riro...\nHongke jocku jocku riro!',
    jawaban: 'YAMKO RAMBE YAMKO',
    poin: 10,
    hint: 'Lagu daerah populer dari tanah Papua',
    notes: 'default'
  }
];

export const DEFAULT_MEMORY_LEVELS: MemoryLevel[] = [
  {
    id: 'm1',
    levelNumber: 1,
    namaLevel: 'LEVEL 1 — 8 Objek (Sederhana)',
    objekList: [
      { id: 'o1', emoji: '🇮🇩', nama: 'Bendera Indonesia', kategori: 'kemerdekaan' },
      { id: 'o2', emoji: '🍎', nama: 'Apel', kategori: 'makanan' },
      { id: 'o3', emoji: '🚗', nama: 'Mobil', kategori: 'kendaraan' },
      { id: 'o4', emoji: '🐔', nama: 'Ayam', kategori: 'hewan' },
      { id: 'o5', emoji: '🍌', nama: 'Pisang', kategori: 'makanan' },
      { id: 'o6', emoji: '⚽', nama: 'Bola', kategori: 'benda' },
      { id: 'o7', emoji: '🏠', nama: 'Rumah', kategori: 'benda' },
      { id: 'o8', emoji: '🥤', nama: 'Es Minuman', kategori: 'makanan' }
    ],
    pertanyaan: 'Sebutkan 3 MAKANAN / MINUMAN yang muncul dalam memori tadi!',
    jawaban: 'Apel 🍎, Pisang 🍌, Es Minuman 🥤',
    poin: 10
  },
  {
    id: 'm2',
    levelNumber: 2,
    namaLevel: 'LEVEL 2 — 10 Objek (Agustusan)',
    objekList: [
      { id: 'o1', emoji: '🇮🇩', nama: 'Bendera Merah Putih', kategori: 'kemerdekaan' },
      { id: 'o2', emoji: '🏆', nama: 'Piala Juara', kategori: 'kemerdekaan' },
      { id: 'o3', emoji: '🥇', nama: 'Medali Emas', kategori: 'kemerdekaan' },
      { id: 'o4', emoji: '🍉', nama: 'Semangka', kategori: 'makanan' },
      { id: 'o5', emoji: '🚲', nama: 'Sepeda Hias', kategori: 'kendaraan' },
      { id: 'o6', emoji: '🥁', nama: 'Drum Band', kategori: 'benda' },
      { id: 'o7', emoji: '🎈', nama: 'Balon Merah', kategori: 'benda' },
      { id: 'o8', emoji: '🐱', nama: 'Kucing', kategori: 'hewan' },
      { id: 'o9', emoji: '🍕', nama: 'Pizza', kategori: 'makanan' },
      { id: 'o10', emoji: '🎁', nama: 'Hadiah Lomba', kategori: 'kemerdekaan' }
    ],
    pertanyaan: 'Ada BERAPA total simbol/benda KEMERDEKAAN / HADIAH yang ada di layar?',
    jawaban: '4 objek (Bendera 🇮🇩, Piala 🏆, Medali 🥇, Hadiah 🎁)',
    poin: 10
  },
  {
    id: 'm3',
    levelNumber: 3,
    namaLevel: 'LEVEL 3 — 12 Objek (Tantangan Berat)',
    objekList: [
      { id: 'o1', emoji: '🇮🇩', nama: 'Bendera', kategori: 'kemerdekaan' },
      { id: 'o2', emoji: '🍧', nama: 'Es Campur', kategori: 'makanan' },
      { id: 'o3', emoji: '🚀', nama: 'Roket', kategori: 'kendaraan' },
      { id: 'o4', emoji: '🦅', nama: 'Burung Garuda', kategori: 'hewan' },
      { id: 'o5', emoji: '🎸', nama: 'Gitar', kategori: 'benda' },
      { id: 'o6', emoji: '🌽', nama: 'Jagung', kategori: 'makanan' },
      { id: 'o7', emoji: '🛵', nama: 'Motor', kategori: 'kendaraan' },
      { id: 'o8', emoji: '🍉', nama: 'Semangka', kategori: 'makanan' },
      { id: 'o9', emoji: '👑', nama: 'Mahkota', kategori: 'benda' },
      { id: 'o10', emoji: '🎺', nama: 'Terompet', kategori: 'benda' },
      { id: 'o11', emoji: '🔥', nama: 'Api Obor', kategori: 'kemerdekaan' },
      { id: 'o12', emoji: '🥥', nama: 'Kelapa Muda', kategori: 'makanan' }
    ],
    pertanyaan: 'Sebutkan SEMUA KENDARAAN yang tadi muncul!',
    jawaban: 'Roket 🚀, Motor 🛵',
    poin: 10
  },
  {
    id: 'm4',
    levelNumber: 4,
    namaLevel: 'LEVEL 4 — Master Memory KP Cinangka',
    objekList: [
      { id: 'o1', emoji: '🇮🇩', nama: 'Merah Putih', kategori: 'kemerdekaan' },
      { id: 'o2', emoji: '🍜', nama: 'Seblak', kategori: 'makanan' },
      { id: 'o3', emoji: '🥇', nama: 'Medali', kategori: 'kemerdekaan' },
      { id: 'o4', emoji: '🎆', nama: 'Kembang Api', kategori: 'kemerdekaan' },
      { id: 'o5', emoji: '🎪', nama: 'Tenda Panggung', kategori: 'benda' },
      { id: 'o6', emoji: '📢', nama: 'Toa Panitia', kategori: 'benda' },
      { id: 'o7', emoji: '🥥', nama: 'Kelapa Panjat Pinang', kategori: 'benda' },
      { id: 'o8', emoji: '🥁', nama: 'Tamborin', kategori: 'benda' },
      { id: 'o9', emoji: '🍍', nama: 'Nanas', kategori: 'makanan' },
      { id: 'o10', emoji: '🏆', nama: 'Piala Bergilir', kategori: 'kemerdekaan' },
      { id: 'o11', emoji: '🐅', nama: 'Harimau', kategori: 'hewan' },
      { id: 'o12', emoji: '✈️', nama: 'Pesawat', kategori: 'kendaraan' }
    ],
    pertanyaan: 'Sebutkan ALAT PANITIA / SOUND yang ada di memori!',
    jawaban: 'Toa Panitia 📢, Tamborin 🥁, Tenda Panggung 🎪',
    poin: 10
  }
];

export const INITIAL_APP_DATA: FullAppData = {
  teams: DEFAULT_TEAMS,
  gambarQuestions: DEFAULT_GAMBAR_QUESTIONS,
  laguQuestions: DEFAULT_LAGU_QUESTIONS,
  memoryLevels: DEFAULT_MEMORY_LEVELS,
  historyLogs: [],
  appsScriptUrl: '',
  state: {
    currentRound: 'WELCOME',
    currentQuestionIndexGambar: 0,
    currentQuestionIndexLagu: 0,
    currentMemoryLevelIndex: 0,
    showAnswer: false,
    isPlayingAudio: false,
    isPlayingFullMedia: false,
    audioTimeRemaining: 5,
    countdownSeconds: 15,
    isTimerRunning: false,
    memoryPhase: 'SHOW',
    memoryTimerSeconds: 10,
    isMemoryTimerRunning: false,
    lastScoredTeamId: null,
    lastPointsAdded: null,
    scoreAnimationKey: 0,
    selectedTeamId: 'red',
    puzzleRevealedTiles: [],
    lastUpdated: Date.now()
  }
};
