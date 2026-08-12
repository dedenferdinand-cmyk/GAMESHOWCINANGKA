import React from 'react';
import { GameHistoryLog } from '../../types';
import { FileText, Download, Trash2, Calendar, Clock } from 'lucide-react';

interface ResultsOperatorProps {
  logs: GameHistoryLog[];
  onClearLogs: () => void;
}

export const ResultsOperator: React.FC<ResultsOperatorProps> = ({
  logs,
  onClearLogs
}) => {
  const handleDownloadCSV = () => {
    if (logs.length === 0) return;
    const headers = ['Waktu', 'Ronde', 'Nomor Soal', 'Tim', 'Poin Diberikan', 'Total Skor'];
    const rows = logs.map(l => [
      `"${l.waktu}"`,
      `"${l.ronde}"`,
      `"${l.nomorSoal}"`,
      `"${l.tim}"`,
      l.poin,
      l.totalSkor
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Hasil_Cinangka_Game_Show_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="results-operator" className="space-y-6 select-none">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-black text-white">CATATAN & HASIL PERMAINAN</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Riwayat pemberian poin per ronde & log transaksi skor
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleDownloadCSV}
            disabled={logs.length === 0}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs shadow transition flex items-center space-x-1.5 disabled:opacity-40"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor CSV</span>
          </button>

          <button
            onClick={onClearLogs}
            disabled={logs.length === 0}
            className="bg-red-950/60 hover:bg-red-900 border border-red-800/80 text-red-300 font-bold px-3 py-2.5 rounded-xl text-xs transition disabled:opacity-40"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        {logs.length === 0 ? (
          <div className="p-12 text-center text-slate-500 space-y-2">
            <Clock className="w-10 h-10 mx-auto text-slate-600 mb-2" />
            <p className="font-bold text-sm text-slate-400">Belum ada riwayat poin yang dicatat</p>
            <p className="text-xs">Berikan poin pada soal pertama untuk memulai pencatatan log.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-bold uppercase border-b border-slate-800">
                <tr>
                  <th className="p-3.5">Waktu</th>
                  <th className="p-3.5">Ronde</th>
                  <th className="p-3.5">No. Soal</th>
                  <th className="p-3.5">Tim Peserta</th>
                  <th className="p-3.5">Poin</th>
                  <th className="p-3.5">Total Skor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/50 transition font-medium">
                    <td className="p-3.5 text-slate-400 font-mono text-[11px]">{log.waktu}</td>
                    <td className="p-3.5 font-bold text-white">{log.ronde}</td>
                    <td className="p-3.5 font-mono text-amber-400">{log.nomorSoal}</td>
                    <td className="p-3.5 font-extrabold text-white">{log.tim}</td>
                    <td className={`p-3.5 font-black ${log.poin > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {log.poin > 0 ? `+${log.poin}` : log.poin}
                    </td>
                    <td className="p-3.5 font-mono font-bold text-amber-300">{log.totalSkor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
