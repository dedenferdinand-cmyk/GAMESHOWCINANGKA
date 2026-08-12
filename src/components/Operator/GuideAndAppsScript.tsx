import React, { useState } from 'react';
import { CODE_GS_CONTENT, getBloggerEmbedSnippet } from '../../lib/googleAppsScript';
import { Code, Copy, Check, FileSpreadsheet, Globe, Monitor, ExternalLink, HelpCircle } from 'lucide-react';

export const GuideAndAppsScript: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'codegs' | 'sheets' | 'blogger' | 'usage'>('codegs');

  const appUrl = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : 'https://myapp.com';
  const embedCode = getBloggerEmbedSnippet(appUrl, 'projector');

  const handleCopyCode = () => {
    navigator.clipboard.writeText(CODE_GS_CONTENT);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleCopyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopiedEmbed(true);
    setTimeout(() => setCopiedEmbed(false), 2500);
  };

  return (
    <div id="guide-and-appsscript" className="space-y-6 select-none">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <Code className="w-5 h-5 text-red-500" />
            <h2 className="text-xl font-black text-white">PANDUAN, CODE.GS & BLOGGER EMBED</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Petunjuk lengkap setup Google Apps Script API, Google Sheets, dan Embed Blogspot
          </p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex border-b border-slate-800 space-x-2">
        <button
          onClick={() => setActiveSubTab('codegs')}
          className={`px-4 py-2.5 text-xs font-black rounded-t-xl transition ${
            activeSubTab === 'codegs'
              ? 'bg-red-600 text-white'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          📜 KODE Code.gs
        </button>

        <button
          onClick={() => setActiveSubTab('sheets')}
          className={`px-4 py-2.5 text-xs font-black rounded-t-xl transition ${
            activeSubTab === 'sheets'
              ? 'bg-red-600 text-white'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          📊 STRUKTUR GOOGLE SHEETS
        </button>

        <button
          onClick={() => setActiveSubTab('blogger')}
          className={`px-4 py-2.5 text-xs font-black rounded-t-xl transition ${
            activeSubTab === 'blogger'
              ? 'bg-red-600 text-white'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          🌐 EMBED BLOGGER / BLOGSPOT
        </button>

        <button
          onClick={() => setActiveSubTab('usage')}
          className={`px-4 py-2.5 text-xs font-black rounded-t-xl transition ${
            activeSubTab === 'usage'
              ? 'bg-red-600 text-white'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          💻 PETUNJUK OPERATOR & PROYEKTOR
        </button>
      </div>

      {/* Tab 1: Code.gs */}
      {activeSubTab === 'codegs' && (
        <div className="bg-slate-900 border border-slate-800 rounded-b-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-white">Source Code Backend Google Apps Script (Code.gs)</h3>
              <p className="text-xs text-slate-400">
                Salin seluruh kode di bawah ini lalu tempelkan ke Google Apps Script Editor.
              </p>
            </div>

            <button
              onClick={handleCopyCode}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-4 py-2 rounded-xl text-xs shadow transition flex items-center space-x-1.5 shrink-0"
            >
              {copiedCode ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode ? 'TERSALIN!' : 'SALIN SEMUA KODE'}</span>
            </button>
          </div>

          <div className="relative rounded-xl bg-slate-950 border border-slate-800 p-4 max-h-96 overflow-y-auto font-mono text-xs text-slate-300">
            <pre>{CODE_GS_CONTENT}</pre>
          </div>
        </div>
      )}

      {/* Tab 2: Sheets Structure */}
      {activeSubTab === 'sheets' && (
        <div className="bg-slate-900 border border-slate-800 rounded-b-2xl p-6 space-y-6 text-xs text-slate-300">
          <h3 className="text-sm font-extrabold text-white uppercase">Struktur Tab Sheet di Google Sheets</h3>
          <p className="text-slate-400">
            Aplikasi akan otomatis membuat sheet default jika belum ada. Anda juga bisa membuatnya manual dengan nama sheet berikut:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-amber-400">1. SHEET: PESERTA</h4>
              <p className="font-mono text-[11px] text-slate-400">
                | id | name | color | score |
              </p>
              <p className="text-[11px] text-slate-500">Menyimpan nama 4 tim & skor realtime.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-amber-400">2. SHEET: SOAL_GAMBAR</h4>
              <p className="font-mono text-[11px] text-slate-400">
                | id | nomor | pertanyaan | gambarUrl | jawaban | poin |
              </p>
              <p className="text-[11px] text-slate-500">Menyimpan daftar soal Tebak Gambar.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-amber-400">3. SHEET: SOAL_LAGU</h4>
              <p className="font-mono text-[11px] text-slate-400">
                | id | nomor | judul | audioUrl | jawaban | poin |
              </p>
              <p className="text-[11px] text-slate-500">Menyimpan daftar soal Tebak Lagu.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-amber-400">4. SHEET: HASIL</h4>
              <p className="font-mono text-[11px] text-slate-400">
                | waktu | ronde | nomorSoal | tim | poin | totalSkor |
              </p>
              <p className="text-[11px] text-slate-500">Mencatat riwayat penambahan poin.</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Blogger Embed */}
      {activeSubTab === 'blogger' && (
        <div className="bg-slate-900 border border-slate-800 rounded-b-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-white">Kode HTML Embed iFrame untuk Blogger / Blogspot</h3>
              <p className="text-xs text-slate-400">
                Tempelkan kode ini di dalam postingan Blogger dalam mode <strong>HTML View</strong>.
              </p>
            </div>

            <button
              onClick={handleCopyEmbed}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-4 py-2 rounded-xl text-xs shadow transition flex items-center space-x-1.5 shrink-0"
            >
              {copiedEmbed ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
              <span>{copiedEmbed ? 'TERSALIN!' : 'SALIN KODE IFRAME'}</span>
            </button>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-300">
            <pre>{embedCode}</pre>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
            <h4 className="font-extrabold text-amber-400">💡 LINGKUP ROUTING DI BLOGGER:</h4>
            <p>
              • Mode Operator: <code className="bg-slate-900 px-2 py-0.5 rounded text-red-400">{appUrl}?mode=operator</code>
            </p>
            <p>
              • Mode Proyektor: <code className="bg-slate-900 px-2 py-0.5 rounded text-red-400">{appUrl}?mode=projector</code>
            </p>
          </div>
        </div>
      )}

      {/* Tab 4: Usage Instructions */}
      {activeSubTab === 'usage' && (
        <div className="bg-slate-900 border border-slate-800 rounded-b-2xl p-6 space-y-6 text-xs text-slate-300">
          <h3 className="text-sm font-extrabold text-white uppercase">Cara Penggunaan Pada Acara Game Show</h3>

          <div className="space-y-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-red-400 text-sm">1. LAPTOP OPERATOR (PANITIA)</h4>
              <p>• Buka browser di laptop operator dengan URL yang diakhiri <code className="bg-slate-900 px-2 py-0.5 rounded text-red-400">?mode=operator</code>.</p>
              <p>• Gunakan sidebar untuk berpindah antara Tebak Gambar, Tebak Lagu, Memory Challenge, dan Scoreboard.</p>
              <p>• Tekan tombol "Mulai Countdown", "Tampilkan Jawaban", dan "Benar +10" sesuai respon peserta.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-amber-400 text-sm">2. PROYEKTOR LAYAR BESAR</h4>
              <p>• Hubungkan kabel HDMI proyektor ke laptop panitia (atau laptop lain).</p>
              <p>• Buka tab baru dengan URL yang diakhiri <code className="bg-slate-900 px-2 py-0.5 rounded text-amber-400">?mode=projector</code> lalu geser jendela ke layar proyektor.</p>
              <p>• Tekan tombol <strong>FULLSCREEN</strong> agar tampilan menjadi fullscreen 1920x1080 tanpa tombol administrasi.</p>
              <p>• Tampilan proyektor akan otomatis berubah secara realtime setiap operator menekan tombol!</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
