import React from 'react';
import { Team } from '../types';
import { Trophy, Plus, Minus, Award, Flame } from 'lucide-react';

interface ScoreboardWidgetProps {
  teams: Team[];
  lastScoredTeamId?: string | null;
  lastPointsAdded?: number | null;
  scoreAnimationKey?: number;
  onAdjustScore?: (teamId: string, amount: number) => void;
  selectedTeamId?: string | null;
  onSelectTeam?: (teamId: string) => void;
  isProjectorMode?: boolean;
}

export const ScoreboardWidget: React.FC<ScoreboardWidgetProps> = ({
  teams = [],
  lastScoredTeamId,
  lastPointsAdded,
  scoreAnimationKey,
  onAdjustScore,
  selectedTeamId,
  onSelectTeam,
  isProjectorMode = false
}) => {
  const safeTeams = (teams || []).filter(Boolean);
  // Sort teams by score for visual rank if needed or keep default order
  const highestScore = safeTeams.length > 0 ? Math.max(...safeTeams.map(t => t?.score ?? 0)) : 0;

  return (
    <div id="scoreboard-widget" className="w-full select-none">
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 ${isProjectorMode ? 'gap-4 md:gap-6' : ''}`}>
        {safeTeams.map((team, idx) => {
          const isHighest = (team?.score ?? 0) > 0 && (team?.score ?? 0) === highestScore;
          const isJustScored = lastScoredTeamId === team.id;
          const isSelected = selectedTeamId === team.id;

          return (
            <div
              key={team.id ? `${team.id}-${idx}` : `team-${idx}`}
              onClick={() => onSelectTeam && team.id && onSelectTeam(team.id)}
              className={`relative rounded-2xl transition-all duration-300 p-4 border ${
                isProjectorMode ? 'p-6 shadow-2xl' : 'shadow-md'
              } ${
                isSelected && !isProjectorMode
                  ? 'ring-4 ring-white/80 bg-slate-900 border-red-500 scale-[1.02]'
                  : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
              }`}
              style={{
                borderTopColor: team.color,
                borderTopWidth: isProjectorMode ? '8px' : '6px'
              }}
            >
              {/* Leader Badge */}
              {isHighest && (
                <div className="absolute -top-3 right-3 bg-amber-500 text-black text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center space-x-1 shadow-lg border border-amber-300 animate-bounce">
                  <Trophy className="w-3 h-3 fill-black" />
                  <span>MEMIMPIN</span>
                </div>
              )}

              {/* Floating +10 Score Animation */}
              {isJustScored && lastPointsAdded && (
                <div 
                  key={scoreAnimationKey}
                  className="absolute -top-8 left-1/2 -translate-x-1/2 bg-emerald-500 text-white font-black text-sm px-3 py-1 rounded-full shadow-2xl border-2 border-white animate-bounce z-30 flex items-center space-x-1"
                >
                  <Flame className="w-4 h-4 fill-white" />
                  <span>{lastPointsAdded > 0 ? `+${lastPointsAdded}` : lastPointsAdded} POIN</span>
                </div>
              )}

              {/* Team Name Header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span 
                    className="w-4 h-4 rounded-full shadow-inner inline-block shrink-0" 
                    style={{ backgroundColor: team?.color || '#3b82f6' }}
                  />
                  <h4 className={`font-black tracking-wide uppercase text-white ${
                    isProjectorMode ? 'text-lg md:text-2xl' : 'text-sm'
                  }`}>
                    {team?.name || 'TIM'}
                  </h4>
                </div>
              </div>

              {/* Score Display */}
              <div className="flex items-baseline justify-between mt-1">
                <div className={`font-black font-mono tracking-tight text-white ${
                  isProjectorMode ? 'text-4xl md:text-6xl text-amber-400' : 'text-3xl text-amber-400'
                }`}>
                  {team.score}
                </div>
                <span className="text-xs text-slate-400 font-bold uppercase">POIN</span>
              </div>

              {/* Quick Operator Adjustment Buttons */}
              {!isProjectorMode && onAdjustScore && (
                <div className="flex items-center space-x-1.5 mt-3 pt-2 border-t border-slate-800/80">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAdjustScore(team.id, 10);
                    }}
                    className="flex-1 bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/40 py-1 px-2 rounded-lg text-xs font-black transition flex items-center justify-center space-x-1"
                    title="Tambah 10 Poin"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+10</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAdjustScore(team.id, -10);
                    }}
                    className="bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-800/40 py-1 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center"
                    title="Kurangi 10 Poin"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
