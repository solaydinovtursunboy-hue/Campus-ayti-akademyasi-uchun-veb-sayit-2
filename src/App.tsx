import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  MapPin,
  Pencil,
  Phone,
  Play,
  Settings,
} from 'lucide-react';
import {
  AttendanceRow,
  AttendanceStatus,
  ContactItem,
  CourseId,
  DEFAULT_ATTENDANCE,
  DEFAULT_CONTACTS,
  EXTRA_MODULES,
  GOOGLE_MAPS_EMBED_URL,
  Language,
  MEDIA,
  TEAM_MEMBERS,
  TeamMember,
  VideoItem,
  VIDEOS,
} from './data/config';
import { translations } from './data/translations';
import { Navbar, UserProfile } from './components/Navbar';
import { InteractiveLab } from './components/InteractiveLab';
import { CourseMatcher } from './components/CourseMatcher';
import {
  AttendanceTracker,
  CampusShowcase3D,
  MonthlyExamCard,
} from './components/AcademyWidgets';
import { AdviceSection } from './components/AdviceSection';
import {
  EditContactsModal,
  EnrollmentModal,
  ProfileModal,
  VideoPlayerModal,
} from './components/Modals';
import { useCardEffects, useRevealRef } from './hooks/useUiEffects';

const STORAGE_KEYS = {
  lang: 'campus_ayti_lang',
  theme: 'campus_ayti_theme',
  profile: 'campus_ayti_profile',
  contacts: 'campus_ayti_contacts',
  attendance: 'campus_ayti_attendance',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const RevealBlock: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const reveal = useRevealRef<HTMLDivElement>();
  return (
    <div ref={reveal.ref} className={`${reveal.className} ${className}`}>
      {children}
    </div>
  );
};

interface CourseCardProps {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  meta: string;
  buttonLabel: string;
  onEnroll: () => void;
  accent?: 'cyan' | 'indigo';
}

const CourseCard: React.FC<CourseCardProps> = ({
  image,
  title,
  subtitle,
  description,
  meta,
  buttonLabel,
  onEnroll,
  accent = 'cyan',
}) => {
  const tilt = useCardEffects(5);
  return (
    <div className="tilt-perspective h-full">
      <div
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        style={tilt.style}
        className="spotlight-card h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] overflow-hidden flex flex-col transition-transform duration-200 ease-out"
      >
        <div className="relative z-10 aspect-[4/3] w-full bg-slate-900 overflow-hidden">
          <img
            src={image}
            alt={title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
          <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-cyan-200">
            {subtitle}
          </p>
        </div>

        <div className="relative z-10 p-6 flex flex-col flex-1 justify-between gap-5">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {description}
            </p>
          </div>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {meta}
            </span>
            <button
              type="button"
              onClick={onEnroll}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                accent === 'cyan'
                  ? 'bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-cyan-400'
                  : 'bg-indigo-600 text-white hover:bg-indigo-500'
              }`}
            >
              {buttonLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface TeamCardProps {
  member: TeamMember;
  lang: Language;
  leadershipTag: string;
  mentorTag: string;
}

const TeamCard: React.FC<TeamCardProps> = ({ member, lang, leadershipTag, mentorTag }) => {
  const tilt = useCardEffects(5);
  return (
    <div className="tilt-perspective h-full">
      <div
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        style={tilt.style}
        className={`spotlight-card h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 ease-out ${
          member.isDirector
            ? 'border-cyan-500/50 bg-gradient-to-br from-white via-cyan-50/40 to-indigo-50/40 dark:from-[#0d162e] dark:via-[#0a1226] dark:to-[#0f172a]'
            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020]'
        }`}
      >
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div
              className={`h-14 w-14 rounded-xl bg-gradient-to-br ${member.accent} text-white flex items-center justify-center font-display text-xl font-bold shrink-0 clip-cyber-sm`}
            >
              {member.initials}
            </div>
            <span className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
              {member.isDirector ? leadershipTag : mentorTag}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white">
            {member.name}
          </h3>
          <p className="mt-0.5 text-sm font-semibold text-cyan-700 dark:text-cyan-400">
            {member.role[lang]}
          </p>
          <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            {member.miniRole[lang]}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {member.bio[lang]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // Lightweight 1.2s splash loader
  const [showSplash, setShowSplash] = useState(true);

  const [lang, setLang] = useState<Language>(() => {
    const saved = readStorage<string>(STORAGE_KEYS.lang, 'uz');
    return saved === 'ru' || saved === 'en' ? saved : 'uz';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = readStorage<string>(STORAGE_KEYS.theme, 'dark');
    return saved !== 'light';
  });

  const [profile, setProfile] = useState<UserProfile | null>(() =>
    readStorage<UserProfile | null>(STORAGE_KEYS.profile, null)
  );

  const [contacts, setContacts] = useState<ContactItem[]>(() =>
    readStorage<ContactItem[]>(STORAGE_KEYS.contacts, DEFAULT_CONTACTS)
  );

  const [attendance, setAttendance] = useState<AttendanceRow[]>(() =>
    readStorage<AttendanceRow[]>(STORAGE_KEYS.attendance, DEFAULT_ATTENDANCE)
  );

  const [extrasExpanded, setExtrasExpanded] = useState(true);
  const [videoFilter, setVideoFilter] = useState<'all' | 'robotics' | 'coding'>('all');
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [enrollCourse, setEnrollCourse] = useState<CourseId>('robotics');
  const [editContactsOpen, setEditContactsOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const heroTilt = useCardEffects(4);
  const t = translations[lang];

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(isDark ? 'dark' : 'light'));
      window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // ignore storage errors
    }
  }, [isDark, lang]);

  const handleSaveProfile = (p: UserProfile) => {
    setProfile(p);
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(p));
    } catch {
      // noop
    }
  };

  const handleRemoveProfile = () => {
    setProfile(null);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.profile);
    } catch {
      // noop
    }
  };

  const handleSaveContacts = (items: ContactItem[]) => {
    setContacts(items);
    try {
      window.localStorage.setItem(STORAGE_KEYS.contacts, JSON.stringify(items));
    } catch {
      // noop
    }
  };

  const handleCycleAttendance = (id: string) => {
    const order: AttendanceStatus[] = ['present', 'excused', 'pending'];
    setAttendance((prev) => {
      const next = prev.map((row) => {
        if (row.id !== id) return row;
        const nextStatus = order[(order.indexOf(row.status) + 1) % order.length];
        return { ...row, status: nextStatus };
      });
      try {
        window.localStorage.setItem(STORAGE_KEYS.attendance, JSON.stringify(next));
      } catch {
        // noop
      }
      return next;
    });
  };

  const handleResetAttendance = () => {
    setAttendance(DEFAULT_ATTENDANCE);
    try {
      window.localStorage.setItem(STORAGE_KEYS.attendance, JSON.stringify(DEFAULT_ATTENDANCE));
    } catch {
      // noop
    }
  };

  const openEnroll = (course: CourseId = 'robotics') => {
    setEnrollCourse(course);
    setEnrollOpen(true);
  };

  const handleCopyPhone = async (id: string, phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // noop
    }
  };

  const filteredVideos =
    videoFilter === 'all' ? VIDEOS : VIDEOS.filter((v) => v.category === videoFilter);

  const fullName = profile ? `${profile.firstName} ${profile.lastName}`.trim() : undefined;

  return (
    <div id="top" className="min-h-screen bg-slate-50 dark:bg-[#050811] text-slate-900 dark:text-slate-100 grid-surface transition-colors duration-200">
      {/* 1.2s Lightweight Scan-line Splash Loader */}
      {showSplash && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050811] text-white overflow-hidden"
          aria-live="polite"
        >
          <div className="relative px-8 py-6 text-center overflow-hidden">
            <p className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              CAMPUS <span className="text-cyan-400">AYTI</span>
            </p>
            <p className="mt-2 text-xs sm:text-sm text-slate-400">{t.splash.loading}</p>
            <div className="absolute inset-x-0 top-0 h-full pointer-events-none overflow-hidden">
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_16px_rgba(34,211,238,0.9)] animate-scanline" />
            </div>
          </div>
        </div>
      )}

      <Navbar
        lang={lang}
        setLang={setLang}
        isDark={isDark}
        toggleTheme={() => setIsDark((d) => !d)}
        profile={profile}
        onOpenProfile={() => setProfileOpen(true)}
        t={t.nav}
      />

      <main className="pt-24 sm:pt-28">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pb-14 sm:pb-20">
          {/* Subtle ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-transparent blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-cyan-700 dark:text-cyan-400">
                  {t.hero.location}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.35rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-slate-950 dark:text-white text-balance">
                  {t.hero.titleLine1}
                  <span className="block bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent">
                    {t.hero.titleLine2}
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openEnroll('robotics')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-cyan-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {t.hero.ctaEnroll}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#videos"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 text-slate-900 dark:text-white text-sm font-semibold hover:border-cyan-500/60 transition-colors whitespace-nowrap"
                  >
                    <Play className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                    {t.hero.ctaVideos}
                  </a>
                  <a
                    href="#advice"
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap"
                  >
                    {t.hero.ctaAdvice}
                  </a>
                </div>

                {!profile && (
                  <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
                    {t.hero.welcomeHint}{' '}
                    <button
                      type="button"
                      onClick={() => setProfileOpen(true)}
                      className="font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                    >
                      {t.nav.login}
                    </button>
                  </p>
                )}
              </div>

              <div className="lg:col-span-6 tilt-perspective flex">
                <div
                  onMouseMove={heroTilt.onMouseMove}
                  onMouseLeave={heroTilt.onMouseLeave}
                  style={heroTilt.style}
                  className="w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 clip-cyber shadow-xl dark:shadow-[0_24px_64px_rgba(6,182,212,0.12)] transition-transform duration-200 ease-out min-h-[260px]"
                >
                  <img
                    src={MEDIA.heroCampus}
                    alt="CAMPUS AYTI robotics and coding laboratory"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bento Stat Cards Row */}
            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0a1020]/90 p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.hero.statTuitionLabel}
                </p>
                <p className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white tabular-nums">
                  {t.hero.statTuitionValue}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0a1020]/90 p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.hero.statScheduleLabel}
                </p>
                <p className="mt-2 font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>{t.hero.statScheduleValue}</span>
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0a1020]/90 p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.hero.statTracksLabel}
                </p>
                <p className="mt-2 font-display text-xl sm:text-2xl font-bold text-cyan-700 dark:text-cyan-400">
                  {t.hero.statTracksValue}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COURSES SECTION */}
        <section id="courses" className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/70">
          <RevealBlock className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                {t.courses.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                {t.courses.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                {t.courses.subtitle}
              </p>
            </div>

            <div className="mt-10 grid md:grid-cols-2 gap-6 items-stretch">
              <CourseCard
                image={MEDIA.courseRobotics}
                title={t.courses.roboticsTitle}
                subtitle={t.courses.roboticsSubtitle}
                description={t.courses.roboticsDesc}
                meta={t.courses.roboticsMeta}
                buttonLabel={t.courses.enrollBtn}
                onEnroll={() => openEnroll('robotics')}
                accent="cyan"
              />
              <CourseCard
                image={MEDIA.courseCoding}
                title={t.courses.codingTitle}
                subtitle={t.courses.codingSubtitle}
                description={t.courses.codingDesc}
                meta={t.courses.codingMeta}
                buttonLabel={t.courses.enrollBtn}
                onEnroll={() => openEnroll('coding')}
                accent="indigo"
              />
            </div>

            {/* Expandable Extra Modules */}
            <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] overflow-hidden">
              <button
                type="button"
                onClick={() => setExtrasExpanded((e) => !e)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {t.courses.extraTitle}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.courses.extraNote}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 whitespace-nowrap shrink-0">
                  {extrasExpanded ? t.courses.extraToggleHide : t.courses.extraToggleShow}
                  {extrasExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </span>
              </button>

              {extrasExpanded && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-slate-200 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-800">
                  {EXTRA_MODULES.map((mod) => (
                    <div key={mod.id} className="bg-white dark:bg-[#0a1020] p-5 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                          {mod.focus[lang]}
                        </p>
                        <h4 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                          {mod.title[lang]}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {mod.description[lang]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 2-Step Course Matcher */}
            <div className="mt-8">
              <CourseMatcher
                t={t.matcher}
                roboticsTitle={t.courses.roboticsTitle}
                codingTitle={t.courses.codingTitle}
                onEnrollCourse={(course) => openEnroll(course)}
              />
            </div>
          </RevealBlock>
        </section>

        {/* INTERACTIVE MINI LAB */}
        <section id="lab" className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/70">
          <RevealBlock className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <InteractiveLab t={t.lab} savedName={profile?.firstName} />
          </RevealBlock>
        </section>

        {/* YOUTUBE DARSLIKLAR */}
        <section id="videos" className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/70">
          <RevealBlock className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  {t.videos.kicker}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                  {t.videos.title}
                </h2>
                <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                  {t.videos.subtitle}
                </p>
              </div>

              <div className="inline-flex items-center p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start">
                {(
                  [
                    { id: 'all', label: t.videos.filterAll },
                    { id: 'robotics', label: t.videos.filterRobotics },
                    { id: 'coding', label: t.videos.filterCoding },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setVideoFilter(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      videoFilter === tab.id
                        ? 'bg-white dark:bg-cyan-500/20 text-slate-950 dark:text-cyan-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredVideos.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] overflow-hidden hover:border-cyan-500/60 transition-colors flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                    <img
                      src={vid.thumbnail}
                      alt={vid.title[lang]}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                      <div className="h-11 w-11 rounded-full bg-white/90 text-slate-950 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                        <Play className="h-4 w-4 ml-0.5 fill-slate-950" />
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-950/85 text-[11px] font-mono text-white tabular-nums">
                      {vid.duration}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col flex-1 justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium text-cyan-700 dark:text-cyan-400">
                        {vid.category === 'robotics' ? t.videos.filterRobotics : t.videos.filterCoding} · {vid.instructor}
                      </p>
                      <h3 className="mt-1 font-display text-sm font-semibold leading-snug text-slate-900 dark:text-white">
                        {vid.title[lang]}
                      </h3>
                    </div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                      {t.videos.watchBtn}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </RevealBlock>
        </section>

        {/* 3D SHOWCASE + ATTENDANCE + MONTHLY EXAM */}
        <section className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/70">
          <RevealBlock className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <CampusShowcase3D lang={lang} t={t.showcase} />
            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7">
                <AttendanceTracker
                  lang={lang}
                  t={t.attendance}
                  rows={attendance}
                  onCycleStatus={handleCycleAttendance}
                  onReset={handleResetAttendance}
                />
              </div>
              <div className="lg:col-span-5">
                <MonthlyExamCard t={t.exam} studentName={fullName} />
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* TEAM SECTION */}
        <section id="team" className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/70">
          <RevealBlock className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                {t.team.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                {t.team.title}
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                {t.team.subtitle}
              </p>
            </div>

            <div className="mt-10 grid md:grid-cols-3 gap-6 items-stretch">
              {TEAM_MEMBERS.map((member) => (
                <TeamCard
                  key={member.id}
                  member={member}
                  lang={lang}
                  leadershipTag={t.team.leadershipTag}
                  mentorTag={t.team.mentorTag}
                />
              ))}
            </div>
          </RevealBlock>
        </section>

        {/* ADVICE TO DIRECTOR NURSAID */}
        <div className="border-t border-slate-200/80 dark:border-slate-800/70">
          <RevealBlock>
            <AdviceSection t={t.advice} defaultName={profile?.firstName} />
          </RevealBlock>
        </div>

        {/* CONTACT & GOOGLE MAP */}
        <section id="contact" className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/70">
          <RevealBlock className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  {t.contact.kicker}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                  {t.contact.title}
                </h2>
                <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                  {t.contact.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditContactsOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:border-cyan-500 transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
              >
                <Pencil className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                {t.contact.editBtn}
              </button>
            </div>

            <div className="mt-10 grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] p-6 space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  {contacts.map((c) => (
                    <div
                      key={c.id}
                      className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{c.label}</p>
                        <a
                          href={`tel:${c.phone.replace(/[^+\d]/g, '')}`}
                          className="font-mono text-base font-semibold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 tabular-nums"
                        >
                          {c.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyPhone(c.id, c.phone)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-cyan-500 cursor-pointer"
                        >
                          {copiedId === c.id ? (
                            <Check className="h-3.5 w-3.5 text-cyan-500" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedId === c.id ? t.contact.copied : t.contact.copyBtn}
                        </button>
                        <a
                          href={`tel:${c.phone.replace(/[^+\d]/g, '')}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-xs font-semibold"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {t.contact.callBtn}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-sm">
                  <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                    <MapPin className="h-4 w-4 text-cyan-600 dark:text-cyan-400 mt-0.5 shrink-0" />
                    <span>{t.contact.addressValue}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 pl-6.5">
                    {t.contact.hoursValue}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-200 dark:bg-slate-900 min-h-[340px]">
                <iframe
                  title={t.contact.mapTitle}
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full min-h-[340px] border-0"
                />
              </div>
            </div>
          </RevealBlock>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-[#060a14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-display text-lg font-bold text-slate-950 dark:text-white">
                CAMPUS <span className="text-cyan-600 dark:text-cyan-400">AYTI</span>
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.footer.tagline}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">{t.footer.teamCredit}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-slate-300">
              <a href="#courses" className="hover:text-cyan-600 dark:hover:text-cyan-400">{t.nav.courses}</a>
              <a href="#lab" className="hover:text-cyan-600 dark:hover:text-cyan-400">{t.nav.lab}</a>
              <a href="#videos" className="hover:text-cyan-600 dark:hover:text-cyan-400">{t.nav.videos}</a>
              <a href="#team" className="hover:text-cyan-600 dark:hover:text-cyan-400">{t.nav.team}</a>
              <a href="#advice" className="hover:text-cyan-600 dark:hover:text-cyan-400">{t.nav.advice}</a>
              <button
                type="button"
                onClick={() => setEditContactsOpen(true)}
                aria-label={t.footer.editPhones}
                title={t.footer.editPhones}
                className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-500 hover:text-cyan-500 cursor-pointer"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>© {new Date().getFullYear()} CAMPUS AYTI. {t.footer.rights}</span>
            <span>{contacts[0]?.phone}</span>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <ProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
        onRemove={handleRemoveProfile}
        t={t.profileModal}
      />

      <EnrollmentModal
        open={enrollOpen}
        onClose={() => setEnrollOpen(false)}
        initialCourse={enrollCourse}
        profile={profile}
        t={t.enrollModal}
        tCourses={t.courses}
        tGender={{ male: t.profileModal.male, female: t.profileModal.female }}
      />

      <VideoPlayerModal
        video={activeVideo}
        lang={lang}
        onClose={() => setActiveVideo(null)}
        t={t.videos}
      />

      <EditContactsModal
        open={editContactsOpen}
        onClose={() => setEditContactsOpen(false)}
        contacts={contacts}
        onSave={handleSaveContacts}
        t={t.contact}
      />
    </div>
  );
}
