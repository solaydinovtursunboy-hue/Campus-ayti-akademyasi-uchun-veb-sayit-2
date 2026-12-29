import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Plus,
  RotateCcw,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import {
  ContactItem,
  CourseId,
  DEFAULT_CONTACTS,
  Gender,
  Language,
  SkillLevel,
  TELEGRAM_USERNAME,
  TUITION_AMOUNT,
  VideoItem,
} from '../data/config';
import { Translations } from '../data/translations';
import { UserProfile } from './Navbar';

/* ---------- Profile Onboarding Modal ---------- */
interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfile | null;
  onSave: (p: UserProfile) => void;
  onRemove: () => void;
  t: Translations['profileModal'];
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  open,
  onClose,
  profile,
  onSave,
  onRemove,
  t,
}) => {
  const [firstName, setFirstName] = useState(profile?.firstName || '');
  const [lastName, setLastName] = useState(profile?.lastName || '');
  const [gender, setGender] = useState<Gender>(profile?.gender || 'male');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setFirstName(profile?.firstName || '');
      setLastName(profile?.lastName || '');
      setGender(profile?.gender || 'male');
      setError('');
    }
  }, [open, profile]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError(t.errorName);
      return;
    }
    onSave({ firstName: firstName.trim(), lastName: lastName.trim(), gender });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{t.title}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            {t.firstName}
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder={t.firstNamePlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            {t.lastName}
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder={t.lastNamePlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
            />
          </label>

          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">{t.gender}</p>
            <div className="grid grid-cols-2 gap-2">
              {(['male', 'female'] as Gender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                    gender === g
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {g === 'male' ? t.male : t.female}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-cyan-400 cursor-pointer"
            >
              {t.saveBtn}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              {t.skipBtn}
            </button>
          </div>

          {profile && (
            <button
              type="button"
              onClick={() => {
                onRemove();
                onClose();
              }}
              className="w-full pt-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              {t.removeBtn}
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

/* ---------- Enrollment Modal ---------- */
interface EnrollmentModalProps {
  open: boolean;
  onClose: () => void;
  initialCourse: CourseId;
  profile: UserProfile | null;
  t: Translations['enrollModal'];
  tCourses: Translations['courses'];
  tGender: { male: string; female: string };
}

export const EnrollmentModal: React.FC<EnrollmentModalProps> = ({
  open,
  onClose,
  initialCourse,
  profile,
  t,
  tCourses,
  tGender,
}) => {
  const [course, setCourse] = useState<CourseId>(initialCourse);
  const [level, setLevel] = useState<SkillLevel>('beginner');
  const [firstName, setFirstName] = useState(profile?.firstName || '');
  const [lastName, setLastName] = useState(profile?.lastName || '');
  const [gender, setGender] = useState<Gender>(profile?.gender || 'male');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setCourse(initialCourse);
      setFirstName(profile?.firstName || '');
      setLastName(profile?.lastName || '');
      setGender(profile?.gender || 'male');
      setError('');
      setDone(false);
    }
  }, [open, initialCourse, profile]);

  if (!open) return null;

  const courseLabel = course === 'robotics' ? tCourses.roboticsTitle : tCourses.codingTitle;
  const levelLabel = level === 'beginner' ? t.beginner : level === 'intermediate' ? t.intermediate : t.advanced;
  const summaryText = [
    'CAMPUS AYTI — Kursga yozilish',
    `Kurs: ${courseLabel}`,
    `Daraja: ${levelLabel}`,
    `Ism Familiya: ${firstName} ${lastName}`,
    `Jinsi: ${gender === 'male' ? tGender.male : tGender.female}`,
    `Telefon: ${phone}`,
    `To'lov: ${TUITION_AMOUNT} ${tCourses.tuitionSuffix}`,
    `Jadval: ${tCourses.scheduleShort}`,
  ].join('\n');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !phone.trim()) {
      setError(t.errorRequired);
      return;
    }
    setError('');
    setDone(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // safe noop
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg my-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{t.title}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {done ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 p-4">
              <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">{t.successTitle}</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{t.successDesc}</p>
            </div>
            <pre className="rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-xs font-mono whitespace-pre-wrap text-slate-800 dark:text-slate-200">
              {summaryText}
            </pre>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-sm font-semibold cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {t.copySummary}
              </button>
              <a
                href={`https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(summaryText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white hover:border-cyan-500"
              >
                <Send className="h-4 w-4" />
                {t.sendTelegram}
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-4">
            {/* Course Selector */}
            <div className="grid grid-cols-2 gap-2">
              {(['robotics', 'coding'] as CourseId[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCourse(c)}
                  className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    course === c
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {c === 'robotics' ? tCourses.roboticsTitle : tCourses.codingTitle}
                </button>
              ))}
            </div>

            {/* Skill Level */}
            <div>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">{t.levelLabel}</p>
              <div className="grid grid-cols-3 gap-2">
                {(['beginner', 'intermediate', 'advanced'] as SkillLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevel(lvl)}
                    className={`py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      level === lvl
                        ? 'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-200'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lvl === 'beginner' ? t.beginner : lvl === 'intermediate' ? t.intermediate : t.advanced}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder={t.firstName}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
              />
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder={t.lastName}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="grid grid-cols-2 gap-1.5">
                {(['male', 'female'] as Gender[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`rounded-xl border text-xs font-semibold cursor-pointer ${
                      gender === g
                        ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {g === 'male' ? tGender.male : tGender.female}
                  </button>
                ))}
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white font-mono"
              />
            </div>

            {/* Summary Card */}
            <div className="rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-4 text-xs space-y-1.5">
              <p className="font-semibold text-slate-900 dark:text-white">{t.summaryTitle}</p>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{t.summaryCourse}</span>
                <span className="font-semibold text-slate-900 dark:text-white">{courseLabel}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{t.summaryLevel}</span>
                <span className="font-semibold text-slate-900 dark:text-white">{levelLabel}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{t.summaryTuition}</span>
                <span className="font-mono font-semibold text-cyan-700 dark:text-cyan-300">
                  {TUITION_AMOUNT} {tCourses.tuitionSuffix}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{t.summarySchedule}</span>
                <span className="text-right font-medium text-slate-900 dark:text-white">{tCourses.scheduleShort}</span>
              </div>
            </div>

            {error && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-cyan-400 cursor-pointer"
            >
              {t.submitBtn}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

/* ---------- Video Player Modal ---------- */
interface VideoPlayerModalProps {
  video: VideoItem | null;
  lang: Language;
  onClose: () => void;
  t: Translations['videos'];
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ video, lang, onClose, t }) => {
  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-950 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800">
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-lg font-semibold text-white truncate">
              {video.title[lang]}
            </h3>
            <p className="text-xs text-slate-400">
              {t.instructorLabel}: {video.instructor} · {video.duration}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeModal}
            className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0`}
            title={video.title[lang]}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/60">
          <p className="text-sm text-slate-300">{video.summary[lang]}</p>
          <a
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-500 text-slate-950 text-xs font-semibold hover:bg-cyan-400 whitespace-nowrap shrink-0 self-start"
          >
            {t.openYoutube}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

/* ---------- Editable Contacts Modal ---------- */
interface EditContactsModalProps {
  open: boolean;
  onClose: () => void;
  contacts: ContactItem[];
  onSave: (items: ContactItem[]) => void;
  t: Translations['contact'];
}

export const EditContactsModal: React.FC<EditContactsModalProps> = ({
  open,
  onClose,
  contacts,
  onSave,
  t,
}) => {
  const [draft, setDraft] = useState<ContactItem[]>(contacts);

  useEffect(() => {
    if (open) setDraft(contacts.map((c) => ({ ...c })));
  }, [open, contacts]);

  if (!open) return null;

  const updateItem = (id: string, field: 'label' | 'phone', val: string) => {
    setDraft((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: val } : c)));
  };

  const addItem = () => {
    setDraft((prev) => [...prev, { id: `c-${Date.now()}`, label: '', phone: '' }]);
  };

  const deleteItem = (id: string) => {
    setDraft((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSave = () => {
    const cleaned = draft.filter((c) => c.label.trim() && c.phone.trim());
    onSave(cleaned.length > 0 ? cleaned : DEFAULT_CONTACTS);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg my-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{t.editModalTitle}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.editModalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3 max-h-[50vh] overflow-y-auto pr-1">
          {draft.map((item) => (
            <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                value={item.label}
                onChange={(e) => updateItem(item.id, 'label', e.target.value)}
                placeholder={t.labelPlaceholder}
                className="col-span-5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white"
              />
              <input
                type="text"
                value={item.phone}
                onChange={(e) => updateItem(item.id, 'phone', e.target.value)}
                placeholder={t.phonePlaceholder}
                className="col-span-6 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => deleteItem(item.id)}
                aria-label={t.deleteBtn}
                className="col-span-1 h-9 inline-flex items-center justify-center rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-dashed border-cyan-500/60 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/10 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            {t.addNumber}
          </button>
          <button
            type="button"
            onClick={() => setDraft(DEFAULT_CONTACTS.map((c) => ({ ...c })))}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.resetBtn}
          </button>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            {t.cancelBtn}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-cyan-400 cursor-pointer"
          >
            {t.saveBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
