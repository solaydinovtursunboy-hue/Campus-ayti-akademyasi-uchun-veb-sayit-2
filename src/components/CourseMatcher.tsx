import React, { useState } from 'react';
import { ArrowRight, Code2, Cpu, RotateCcw } from 'lucide-react';
import { CourseId } from '../data/config';
import { Translations } from '../data/translations';

interface CourseMatcherProps {
  t: Translations['matcher'];
  roboticsTitle: string;
  codingTitle: string;
  onEnrollCourse: (course: CourseId) => void;
}

export const CourseMatcher: React.FC<CourseMatcherProps> = ({
  t,
  roboticsTitle,
  codingTitle,
  onEnrollCourse,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [scoreRobotics, setScoreRobotics] = useState(0);

  const pick = (isRobotics: boolean) => {
    const nextScore = scoreRobotics + (isRobotics ? 1 : 0);
    setScoreRobotics(nextScore);
    setStep((s) => (s === 1 ? 2 : 3));
  };

  const reset = () => {
    setScoreRobotics(0);
    setStep(1);
  };

  const recommended: CourseId = scoreRobotics >= 1 ? 'robotics' : 'coding';

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">{t.kicker}</p>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {step <= 2 ? `${t.stepPrefix} ${step}/2` : '2/2'}
          </span>
        </div>
        <h3 className="mt-1.5 font-display text-xl font-semibold text-slate-900 dark:text-white">{t.title}</h3>

        {/* Step bar */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className={`h-1 rounded-full ${step >= 1 ? 'bg-cyan-500' : 'bg-slate-200 dark:bg-slate-800'}`} />
          <div className={`h-1 rounded-full ${step >= 2 ? 'bg-indigo-500' : 'bg-slate-200 dark:bg-slate-800'}`} />
        </div>

        {step === 1 && (
          <div className="mt-5">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{t.step1Q}</p>
            <div className="mt-3 grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => pick(true)}
                className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-cyan-500/70 transition-colors cursor-pointer"
              >
                <Cpu className="h-4 w-4 text-cyan-600 dark:text-cyan-400 mb-2" />
                <span className="text-sm text-slate-800 dark:text-slate-200">{t.step1OptA}</span>
              </button>
              <button
                type="button"
                onClick={() => pick(false)}
                className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-indigo-500/70 transition-colors cursor-pointer"
              >
                <Code2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mb-2" />
                <span className="text-sm text-slate-800 dark:text-slate-200">{t.step1OptB}</span>
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-5">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{t.step2Q}</p>
            <div className="mt-3 grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => pick(true)}
                className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-cyan-500/70 transition-colors cursor-pointer"
              >
                <Cpu className="h-4 w-4 text-cyan-600 dark:text-cyan-400 mb-2" />
                <span className="text-sm text-slate-800 dark:text-slate-200">{t.step2OptA}</span>
              </button>
              <button
                type="button"
                onClick={() => pick(false)}
                className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-indigo-500/70 transition-colors cursor-pointer"
              >
                <Code2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400 mb-2" />
                <span className="text-sm text-slate-800 dark:text-slate-200">{t.step2OptB}</span>
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="mt-5 rounded-xl bg-gradient-to-br from-cyan-500/12 via-indigo-500/10 to-transparent border border-cyan-500/30 p-5">
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">{t.resultLabel}</p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {recommended === 'robotics' ? roboticsTitle : codingTitle}
            </p>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {recommended === 'robotics' ? t.roboticsReason : t.codingReason}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onEnrollCourse(recommended)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                {t.enrollRecommended}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.restart}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
