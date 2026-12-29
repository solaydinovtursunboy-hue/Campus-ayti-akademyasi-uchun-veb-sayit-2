import React, { useState } from 'react';
import { Award, CheckCircle2, Clock, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  AttendanceRow,
  AttendanceStatus,
  CAMPUS_ZONES,
  Language,
} from '../data/config';
import { Translations } from '../data/translations';
import { useCardEffects } from '../hooks/useUiEffects';

interface CampusShowcase3DProps {
  lang: Language;
  t: Translations['showcase'];
}

export const CampusShowcase3D: React.FC<CampusShowcase3DProps> = ({ lang, t }) => {
  const [zoneId, setZoneId] = useState<'entrance' | 'lab' | 'classroom'>('entrance');
  const zone = CAMPUS_ZONES.find((z) => z.id === zoneId) ?? CAMPUS_ZONES[0];
  const tilt = useCardEffects(7);

  return (
    <div className="tilt-perspective">
      <div
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        style={tilt.style}
        className="spotlight-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] overflow-hidden transition-transform duration-200 ease-out"
      >
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400">{t.kicker}</p>
            <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
              {t.title}
            </h3>
          </div>
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start">
            {CAMPUS_ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setZoneId(z.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  zoneId === z.id
                    ? 'bg-white dark:bg-cyan-500/20 text-slate-950 dark:text-cyan-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {z.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 aspect-[16/9] sm:aspect-[21/9] w-full bg-slate-900 overflow-hidden">
          <img
            src={zone.image}
            alt={zone.title[lang]}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent flex flex-col justify-end p-5 sm:p-8">
            <p className="text-xs font-medium text-cyan-300">{zone.specs[lang]}</p>
            <h4 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-white">{zone.title[lang]}</h4>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-200">{zone.description[lang]}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface AttendanceTrackerProps {
  lang: Language;
  t: Translations['attendance'];
  rows: AttendanceRow[];
  onCycleStatus: (id: string) => void;
  onReset: () => void;
}

export const AttendanceTracker: React.FC<AttendanceTrackerProps> = ({
  lang,
  t,
  rows,
  onCycleStatus,
  onReset,
}) => {
  const statusMeta: Record<AttendanceStatus, { label: string; cls: string; icon: React.ReactNode }> = {
    present: {
      label: t.present,
      cls: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/40',
      icon: <CheckCircle2 className="h-3.5 w-3.5" />,
    },
    excused: {
      label: t.excused,
      cls: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/40',
      icon: <ShieldCheck className="h-3.5 w-3.5" />,
    },
    pending: {
      label: t.pending,
      cls: 'bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700',
      icon: <Clock className="h-3.5 w-3.5" />,
    },
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] p-5 sm:p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400">{t.kicker}</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">{t.title}</h3>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.resetDemo}
          </button>
        </div>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-3">{t.colStudent}</th>
                <th className="py-2.5 px-3">{t.colDay}</th>
                <th className="py-2.5 px-3 hidden sm:table-cell">{t.colTopic}</th>
                <th className="py-2.5 pl-3 text-right">{t.colStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-sm">
              {rows.map((row) => {
                const meta = statusMeta[row.status];
                return (
                  <tr key={row.id}>
                    <td className="py-3 pr-3">
                      <div className="font-medium text-slate-900 dark:text-white">{row.student}</div>
                      <div className="text-xs font-mono text-slate-500">{row.group}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {row.day[lang]}
                    </td>
                    <td className="py-3 px-3 text-slate-600 dark:text-slate-400 hidden sm:table-cell">
                      {row.topic[lang]}
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => onCycleStatus(row.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${meta.cls}`}
                      >
                        {meta.icon}
                        {meta.label}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{t.helper}</p>
    </div>
  );
};

interface MonthlyExamCardProps {
  t: Translations['exam'];
  studentName?: string;
}

export const MonthlyExamCard: React.FC<MonthlyExamCardProps> = ({ t, studentName }) => {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] p-5 sm:p-6 flex flex-col justify-between h-full">
      <div>
        <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">{t.kicker}</p>
        <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">{t.title}</h3>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>

        <div className="mt-4 space-y-3 text-sm">
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{t.point1Title}</p>
            <p className="text-slate-600 dark:text-slate-400 mt-0.5">{t.point1Desc}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{t.point2Title}</p>
            <p className="text-slate-600 dark:text-slate-400 mt-0.5">{t.point2Desc}</p>
          </div>
        </div>
      </div>

      {/* Verifiable-style Certificate Preview */}
      <div className="mt-6 rounded-xl bg-gradient-to-br from-slate-950 via-[#0d1630] to-indigo-950 border border-cyan-500/30 p-5 text-white clip-cyber-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-mono text-cyan-300 tracking-wide">CAMPUS AYTI</p>
            <p className="mt-1 font-display text-lg font-semibold">{t.certTitle}</p>
          </div>
          <Award className="h-6 w-6 text-cyan-400 shrink-0" />
        </div>
        <div className="mt-4 pt-3 border-t border-white/10">
          <p className="text-[11px] text-slate-400">{t.certIssuedTo}</p>
          <p className="font-display text-lg font-bold text-white truncate">
            {studentName || t.certDefaultName}
          </p>
          <p className="mt-1 text-xs text-slate-300">{t.certCourse}</p>
        </div>
        <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>{t.certIdLabel}: CA-2026-0412</span>
          <span className="text-cyan-300">{t.certSignedBy}</span>
        </div>
      </div>
    </div>
  );
};
