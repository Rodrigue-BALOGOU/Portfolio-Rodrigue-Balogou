'use client';

import { useState } from 'react';
import Link from 'next/link';
import CvDocument from '@/components/ui/CvDocument';

export default function CvView() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen print:min-h-0 bg-slate-900 text-slate-100 py-6 sm:py-10 px-3 sm:px-6 print:bg-white print:text-slate-900 print:p-0">
      {/* Top Floating Actions Bar (Hidden on Print) */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 bg-slate-800/80 backdrop-blur border border-slate-700/70 p-3.5 rounded-xl print:hidden shadow-xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-white transition-colors"
        >
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>{lang === 'fr' ? 'Retour au portfolio' : 'Back to portfolio'}</span>
        </Link>

        <div className="flex items-center gap-2.5">
          {/* Language Toggle */}
          <div className="flex bg-slate-900/80 p-0.5 rounded-lg border border-slate-700 text-xs font-mono">
            <button
              onClick={() => setLang('fr')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                lang === 'fr' ? 'bg-violet-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                lang === 'en' ? 'bg-violet-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Download existing PDF */}
          <a
            href="/CV_Rodrigue_BALOGOU.pdf"
            download
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-600 hover:border-slate-400 text-slate-200 text-xs font-medium transition-all"
          >
            <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>PDF</span>
          </a>

          {/* Print to PDF button */}
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 hover:opacity-90 text-white text-xs font-semibold shadow-md shadow-violet-500/20 transition-all"
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>{lang === 'fr' ? 'Imprimer / Enregistrer en PDF' : 'Print / Save as PDF'}</span>
          </button>
        </div>
      </div>

      {/* Main Resume Paper Document (A4 Ratio Standard) */}
      <CvDocument lang={lang} />

      {/* Print Specific CSS Rules */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          html, body {
            background-color: white !important;
            color: black !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            margin: 0 !important;
            padding: 0 !important;
            font-size: 11px !important;
          }
          article {
            border: none !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}
