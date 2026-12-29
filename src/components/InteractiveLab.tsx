import React, { useEffect, useState } from 'react';
import { AlertTriangle, Cpu, Minus, Plus, Radar, RotateCcw, ShieldCheck, Terminal } from 'lucide-react';
import { Translations } from '../data/translations';

interface InteractiveLabProps {
  t: Translations['lab'];
  savedName?: string;
}

export const InteractiveLab: React.FC<InteractiveLabProps> = ({ t, savedName }) => {
  const [activeTab, setActiveTab] = useState<'robotics' | 'coding'>('robotics');
  const [radarOn, setRadarOn] = useState(true);
  const [servoOn, setServoOn] = useState(true);
  const [ledAlert, setLedAlert] = useState(false);
  const [distance, setDistance] = useState(42);
  const [servoAngle, setServoAngle] = useState(65);

  const [preset, setPreset] = useState<'greeting' | 'counter'>('greeting');
  const [greetingName, setGreetingName] = useState(savedName || 'Nursaid');
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (savedName) {
      setGreetingName(savedName);
    }
  }, [savedName]);

  useEffect(() => {
    if (!radarOn) return;
    const id = window.setInterval(() => {
      setDistance((prev) => {
        const next = prev + (Math.random() > 0.5 ? 6 : -5);
        return Math.max(12, Math.min(96, next));
      });
    }, 1100);
    return () => window.clearInterval(id);
  }, [radarOn]);

  useEffect(() => {
    if (!servoOn) return;
    let dir = 1;
    const id = window.setInterval(() => {
      setServoAngle((prev) => {
        if (prev >= 160) dir = -1;
        if (prev <= 20) dir = 1;
        return prev + dir * 4;
      });
    }, 140);
    return () => window.clearInterval(id);
  }, [servoOn]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] overflow-hidden">
      {/* Header & Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400">{t.kicker}</p>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
            {t.title}
          </h3>
        </div>
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('robotics')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'robotics'
                ? 'bg-white dark:bg-cyan-500/20 text-slate-950 dark:text-cyan-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            {t.roboticsTab}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('coding')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'coding'
                ? 'bg-white dark:bg-indigo-500/25 text-slate-950 dark:text-indigo-200 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            {t.codingTab}
          </button>
        </div>
      </div>

      {activeTab === 'robotics' ? (
        <div className="grid lg:grid-cols-12 gap-6 p-5 sm:p-6">
          {/* Interactive Visual Stage */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {/* Ultrasonic Radar */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col items-center justify-between min-h-[240px]">
              <div className="w-full flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                  <Radar className="h-3.5 w-3.5 text-cyan-400" />
                  {t.radarToggle}
                </span>
                <span className={radarOn ? 'text-cyan-400' : 'text-slate-500'}>
                  {radarOn ? t.statusActive : t.statusStandby}
                </span>
              </div>
              <div className="relative h-36 w-36 my-3 rounded-full border border-cyan-500/30 bg-slate-900/90 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-4 rounded-full border border-cyan-500/20" />
                <div className="absolute inset-9 rounded-full border border-cyan-500/20" />
                <div className="absolute inset-x-0 top-1/2 h-px bg-cyan-500/20" />
                <div className="absolute inset-y-0 left-1/2 w-px bg-cyan-500/20" />
                {radarOn && (
                  <div
                    className="absolute inset-0 animate-radar"
                    style={{
                      background:
                        'conic-gradient(from 0deg, rgba(6,182,212,0.42) 0deg, rgba(6,182,212,0.06) 55deg, transparent 70deg)',
                    }}
                  />
                )}
                {radarOn && (
                  <div
                    className="absolute h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
                    style={{
                      top: `${Math.max(18, Math.min(72, 100 - distance))}%`,
                      left: `${30 + (distance % 40)}%`,
                    }}
                  />
                )}
              </div>
              <div className="w-full flex items-center justify-between text-xs font-mono tabular-nums text-slate-300">
                <span>{t.distanceLabel}</span>
                <span className="text-cyan-300 font-semibold">{radarOn ? `${distance} cm` : '-- cm'}</span>
              </div>
            </div>

            {/* Servo Sweep + LED Alert */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col justify-between min-h-[240px]">
              <div className="w-full flex items-center justify-between text-xs text-slate-400">
                <span className="font-medium text-slate-200">{t.servoToggle}</span>
                <span className="font-mono tabular-nums text-indigo-300">{servoAngle}°</span>
              </div>

              <div className="flex flex-col items-center justify-center my-2">
                <svg viewBox="0 0 180 105" className="w-full max-w-[190px] h-auto" aria-label="Servo motor angle preview">
                  <path
                    d="M 20 88 A 70 70 0 0 1 160 88"
                    fill="none"
                    stroke="rgba(148,163,184,0.22)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <line x1="20" y1="88" x2="160" y2="88" stroke="rgba(148,163,184,0.25)" strokeWidth="2" />
                  <g transform={`translate(90, 88) rotate(${servoAngle - 180})`}>
                    <rect
                      x="0"
                      y="-5"
                      width="62"
                      height="10"
                      rx="5"
                      fill="#6366f1"
                    />
                    <circle cx="56" cy="0" r="3" fill="#22d3ee" />
                  </g>
                  <circle cx="90" cy="88" r="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                </svg>
                <input
                  type="range"
                  min={0}
                  max={180}
                  value={servoAngle}
                  aria-label={t.angleLabel}
                  onChange={(e) => {
                    setServoOn(false);
                    setServoAngle(Number(e.target.value));
                  }}
                  className="w-full accent-cyan-400 mt-1 cursor-pointer"
                />
              </div>

              <div
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs font-medium ${
                  ledAlert
                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                    : 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {ledAlert ? <AlertTriangle className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
                  {ledAlert ? t.ledWarning : t.ledSafe}
                </span>
                <span className="font-mono text-[11px]">{ledAlert ? 'HIGH' : 'LOW'}</span>
              </div>
            </div>
          </div>

          {/* Toggle Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{t.subtitle}</p>
            <div className="flex flex-col gap-3">
              {[
                { label: t.radarToggle, active: radarOn, onToggle: () => setRadarOn((v) => !v) },
                { label: t.servoToggle, active: servoOn, onToggle: () => setServoOn((v) => !v) },
                { label: t.ledToggle, active: ledAlert, onToggle: () => setLedAlert((v) => !v) },
              ].map((ctrl) => (
                <button
                  key={ctrl.label}
                  type="button"
                  onClick={ctrl.onToggle}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                    ctrl.active
                      ? 'border-cyan-500/60 bg-cyan-500/10 text-cyan-700 dark:text-cyan-200'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span>{ctrl.label}</span>
                  <span className="text-xs font-mono uppercase">
                    {ctrl.active ? t.statusActive : t.statusStandby}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6 p-5 sm:p-6">
          {/* Code snippet panel */}
          <div className="lg:col-span-6 rounded-xl bg-slate-950 border border-slate-800 p-4 sm:p-5 font-mono text-xs sm:text-[13px] text-slate-200 overflow-x-auto">
            <div className="flex items-center gap-2 mb-4">
              <button
                type="button"
                onClick={() => setPreset('greeting')}
                className={`px-3 py-1.5 rounded-md font-sans text-xs font-semibold transition-colors cursor-pointer ${
                  preset === 'greeting'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {t.presetGreeting}
              </button>
              <button
                type="button"
                onClick={() => setPreset('counter')}
                className={`px-3 py-1.5 rounded-md font-sans text-xs font-semibold transition-colors cursor-pointer ${
                  preset === 'counter'
                    ? 'bg-indigo-500 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {t.presetCounter}
              </button>
            </div>
            {preset === 'greeting' ? (
              <pre className="leading-relaxed text-cyan-200/95">
                <code>{`const student = "${greetingName || 'CAMPUS AYTI'}";

function renderCard(name) {
  return \`Salom, \${name}!\`;
}

renderCard(student);`}</code>
              </pre>
            ) : (
              <pre className="leading-relaxed text-indigo-200/95">
                <code>{`let count = ${count};

function increment() {
  count += 1;
  return count;
}

function reset() {
  count = 0;
}`}</code>
              </pre>
            )}
          </div>

          {/* Live Output Panel */}
          <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-5 flex flex-col justify-center gap-4">
            {preset === 'greeting' ? (
              <>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t.greetingInputLabel}
                  <input
                    type="text"
                    value={greetingName}
                    onChange={(e) => setGreetingName(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-cyan-500"
                  />
                </label>
                <div className="rounded-xl bg-gradient-to-br from-cyan-500/15 via-indigo-500/10 to-transparent border border-cyan-500/30 p-5">
                  <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {greetingName ? `Salom, ${greetingName}!` : t.greetingPreviewTitle}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{t.greetingPreviewSub}</p>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center gap-4 py-3">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">{t.counterLabel}</p>
                <div className="font-display text-5xl font-bold tabular-nums text-cyan-600 dark:text-cyan-400">
                  {count}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCount((c) => c - 1)}
                    aria-label="Decrease"
                    className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white hover:border-cyan-500 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCount((c) => c + 1)}
                    aria-label="Increase"
                    className="inline-flex items-center justify-center h-10 px-5 rounded-lg bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCount(0)}
                    className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-slate-400 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t.reset}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
