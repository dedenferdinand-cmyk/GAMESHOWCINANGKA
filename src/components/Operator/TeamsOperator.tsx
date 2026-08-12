import React, { useState, useEffect } from 'react';
import { Team } from '../../types';
import { Users, Save, RotateCcw, Plus, Minus, Trophy, Sparkles } from 'lucide-react';

interface TeamsOperatorProps {
  teams: Team[];
  onUpdateTeams: (teams: Team[]) => void;
  onResetGame: () => void;
}

export const TeamsOperator: React.FC<TeamsOperatorProps> = ({
  teams,
  onUpdateTeams,
  onResetGame
}) => {
  const [editedTeams, setEditedTeams] = useState<Team[]>(teams);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setEditedTeams(teams);
  }, [teams]);

  const handleNameChange = (id: string, newName: string) => {
    setEditedTeams(prev => prev.map(t => t.id === id ? { ...t, name: newName } : t));
    setIsSaved(false);
  };

  const handleScoreChange = (id: string, newScore: number) => {
    setEditedTeams(prev => prev.map(t => t.id === id ? { ...t, score: Math.max(0, newScore) } : t));
    setIsSaved(false);
  };

  const handleSave = () => {
    onUpdateTeams(editedTeams);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div id="teams-operator" className="space-y-6 select-none">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-black text-white">PENGATURAN PESERTA / TIM</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Ubah nama 4 tim & sesuaikan skor secara manual
          </p>
        </div>

        <button
          onClick={handleSave}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-5 py-2.5 rounded-xl shadow transition flex items-center space-x-2 text-xs"
        >
          <Save className="w-4 h-4" />
          <span>SIMPAN PERUBAHAN</span>
        </button>
      </div>

      {isSaved && (
        <div className="bg-emerald-950 border border-emerald-500 text-emerald-300 p-3 rounded-xl text-xs font-bold text-center animate-bounce">
          ✓ Data nama tim & skor berhasil diperbarui!
        </div>
      )}

      {/* Team Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(editedTeams || []).map((team, idx) => (
          <div
            key={team.id ? `${team.id}-${idx}` : `team-${idx}`}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg"
            style={{ borderLeftColor: team.color || '#3b82f6', borderLeftWidth: '6px' }}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: team.color || '#3b82f6' }} />
                <span className="text-xs font-extrabold text-slate-400 uppercase">
                  ID: {(team.id || '').toUpperCase()}
                </span>
              </div>
              <span className="text-xs font-black text-amber-400 font-mono">
                SKOR SAAT INI: {team.score ?? 0} POIN
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Nama Tim / RT-RW</label>
                <input
                  type="text"
                  value={team.name || ''}
                  onChange={(e) => handleNameChange(team.id, e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-extrabold text-sm focus:border-red-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Set Skor Manual</label>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleScoreChange(team.id, (team.score || 0) - 10)}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-red-400 font-bold text-xs"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <input
                    type="number"
                    value={team.score ?? 0}
                    onChange={(e) => handleScoreChange(team.id, parseInt(e.target.value, 10) || 0)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-center text-amber-400 font-mono font-black text-lg outline-none"
                  />

                  <button
                    onClick={() => handleScoreChange(team.id, (team.score || 0) + 10)}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold text-xs"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Danger Zone: Reset Game */}
      <div className="bg-red-950/40 border border-red-900/60 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-extrabold text-red-400 text-sm">RESET TOTAL SKOR</h4>
          <p className="text-xs text-slate-400">
            Kembalikan skor semua 4 tim menjadi 0 poin. Gunakan saat memulai babak baru.
          </p>
        </div>

        <button
          onClick={() => {
            if (confirm('Apakah Anda yakin ingin mereset seluruh skor tim menjadi 0?')) {
              onResetGame();
              setEditedTeams(prev => prev.map(t => ({ ...t, score: 0 })));
            }
          }}
          className="bg-red-600 hover:bg-red-500 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs shadow transition flex items-center space-x-2 shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          <span>RESET SKOR JADI 0</span>
        </button>
      </div>
    </div>
  );
};
