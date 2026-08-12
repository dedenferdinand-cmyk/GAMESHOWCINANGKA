import React, { useState } from 'react';
import { FullAppData } from '../../types';
import { fetchFromGoogleSheets, pushToGoogleSheets } from '../../lib/syncService';
import { FileSpreadsheet, CheckCircle2, AlertTriangle, RefreshCw, UploadCloud, DownloadCloud, Radio, Save } from 'lucide-react';

interface SettingsOperatorProps {
  data: FullAppData;
  onUpdateData: (newData: FullAppData) => void;
}

export const SettingsOperator: React.FC<SettingsOperatorProps> = ({
  data,
  onUpdateData
}) => {
  const [urlInput, setUrlInput] = useState(data.appsScriptUrl || '');
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveUrl = () => {
    const updated = { ...data, appsScriptUrl: urlInput.trim() };
    onUpdateData(updated);
    setStatusMsg({ type: 'success', text: 'URL Google Apps Script berhasil disimpan!' });
  };

  const handleTestConnection = async () => {
    if (!urlInput.trim()) {
      setStatusMsg({ type: 'error', text: 'Masukkan URL Google Apps Script terlebih dahulu!' });
      return;
    }
    setIsLoading(true);
    setStatusMsg({ type: 'info', text: 'Menguji koneksi ke Google Sheets...' });

    const res = await fetchFromGoogleSheets(urlInput.trim());
    setIsLoading(false);

    if (res.success) {
      setStatusMsg({ type: 'success', text: '✅ Berhasil terhubung ke Google Sheets API!' });
      if (res.data) {
        onUpdateData({
          ...data,
          appsScriptUrl: urlInput.trim(),
          ...(res.data as any)
        });
      }
    } else {
      setStatusMsg({
        type: 'error',
        text: `⚠️ Database belum terhubung: ${res.error || 'Periksa kembali URL Web App'}`
      });
    }
  };

  const handleSyncToCloud = async () => {
    if (!data.appsScriptUrl) {
      setStatusMsg({ type: 'error', text: 'Atur URL Google Apps Script terlebih dahulu!' });
      return;
    }
    setIsLoading(true);
    setStatusMsg({ type: 'info', text: 'Mengirimkan data ke Google Sheets...' });

    const res = await pushToGoogleSheets(data);
    setIsLoading(false);

    if (res.success) {
      setStatusMsg({ type: 'success', text: '✅ Data skor & status berhasil disimpan ke Google Sheets!' });
    } else {
      setStatusMsg({ type: 'error', text: `Gagal mengirim data: ${res.error}` });
    }
  };

  return (
    <div id="settings-operator" className="space-y-6 select-none">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-black text-white">PENGATURAN GOOGLE SHEETS DATABASE</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Hubungkan aplikasi dengan Google Sheets menggunakan Google Apps Script API
          </p>
        </div>

        <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1.5 border ${
          data.appsScriptUrl ? 'bg-emerald-950 border-emerald-600 text-emerald-300' : 'bg-amber-950 border-amber-600 text-amber-300'
        }`}>
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>{data.appsScriptUrl ? 'TERHUBUNG SCRIPT' : 'LOKAL MODE (TANPA SHEETS)'}</span>
        </div>
      </div>

      {/* Main Settings Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
        <div>
          <label className="block text-xs font-extrabold text-white mb-2 uppercase">
            URL Google Apps Script Web App:
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white font-mono focus:border-red-500 outline-none"
            />

            <button
              onClick={handleSaveUrl}
              className="bg-red-600 hover:bg-red-500 text-white font-extrabold px-5 py-3 rounded-xl text-xs shadow transition flex items-center justify-center space-x-1 shrink-0"
            >
              <Save className="w-4 h-4" />
              <span>Simpan URL</span>
            </button>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Salin URL dari menu <strong>Deploy → Web App</strong> di Google Apps Script editor Anda.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-800">
          <button
            onClick={handleTestConnection}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow transition flex items-center space-x-2"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Uji Koneksi Database</span>
          </button>

          <button
            onClick={handleSyncToCloud}
            disabled={isLoading || !data.appsScriptUrl}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow transition flex items-center space-x-2 disabled:opacity-40"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Simpan Sekarang ke Google Sheets</span>
          </button>
        </div>

        {/* Status Message Display */}
        {statusMsg && (
          <div className={`p-4 rounded-xl border text-xs font-bold flex items-center space-x-2 ${
            statusMsg.type === 'success' ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300' :
            statusMsg.type === 'error' ? 'bg-red-950/80 border-red-500 text-red-300' :
            'bg-slate-800 border-slate-700 text-slate-200'
          }`}>
            {statusMsg.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
            {statusMsg.type === 'error' && <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />}
            <span>{statusMsg.text}</span>
          </div>
        )}
      </div>

      {/* Info Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 text-xs text-slate-300">
        <h4 className="font-extrabold text-amber-400 uppercase">💡 CATATAN LOKAL & CLOUD MODE:</h4>
        <p>
          • Tanpa Google Sheets API, aplikasi ini <strong>tetap berfungsi 100% lancar</strong> menggunakan penyimpanan lokal browser & komunikasi instan antar tab.
        </p>
        <p>
          • Menghubungkan Google Sheets memungkinkan panitia melihat riwayat skor & soal secara online dari mana saja!
        </p>
      </div>
    </div>
  );
};
