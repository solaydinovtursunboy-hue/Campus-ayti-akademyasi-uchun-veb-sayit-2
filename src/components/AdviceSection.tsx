import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { TELEGRAM_USERNAME } from '../data/config';
import { Translations } from '../data/translations';

interface AdviceSectionProps {
  t: Translations['advice'];
  defaultName?: string;
}

export const AdviceSection: React.FC<AdviceSectionProps> = ({ t, defaultName }) => {
  const [name, setName] = useState(defaultName || '');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultName) {
      setName((prev) => prev || defaultName);
    }
  }, [defaultName]);

  const formattedText = [
    'CAMPUS AYTI — Maslahat / Taklif',
    `Qabul qiluvchi: Direktor Nursaid`,
    `Ism: ${name.trim()}`,
    `Aloqa: ${contact.trim()}`,
    subject.trim() ? `Mavzu: ${subject.trim()}` : '',
    `Matn: ${message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError(t.errorRequired);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored safely
    }
  };

  const telegramHref = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(formattedText)}`;

  return (
    <section id="advice" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">{t.kicker}</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a1020] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300 mb-6">
              <Mail className="h-4 w-4" />
              <span>{t.recipientBadge}</span>
            </div>

            {submitted ? (
              <div className="py-6 space-y-5">
                <div className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 p-5">
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {t.successTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{t.successDesc}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-cyan-400 cursor-pointer"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? t.copied : t.copyBtn}
                  </button>
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-semibold hover:border-cyan-500"
                  >
                    <Send className="h-4 w-4" />
                    {t.telegramBtn}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubject('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                  >
                    {t.newAdvice}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    {t.nameLabel}
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    {t.contactLabel}
                    <input
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={t.contactPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                    />
                  </label>
                </div>

                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  {t.subjectLabel}
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.subjectPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
                  />
                </label>

                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  {t.messageLabel}
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.messagePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 resize-none"
                  />
                </label>

                {error && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-cyan-400 transition-colors cursor-pointer"
                  >
                    {t.submitBtn}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-cyan-500 cursor-pointer"
                  >
                    {copied ? <Check className="h-4 w-4 text-cyan-500" /> : <Copy className="h-4 w-4" />}
                    {copied ? t.copied : t.copyBtn}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Live Envelope Preview Card */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-900 via-[#0d152a] to-indigo-950 p-6 sm:p-8 text-white flex flex-col justify-between clip-cyber">
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-xs text-cyan-300">CAMPUS AYTI</p>
                  <p className="mt-1 font-display text-lg font-semibold">{t.envelopeTo}</p>
                </div>
                <div className="h-10 w-10 rounded-lg border border-cyan-400/40 bg-cyan-400/10 flex items-center justify-center font-display text-xs font-bold text-cyan-300 shrink-0">
                  NS
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div>
                  <p className="text-xs text-slate-400">{t.envelopeFrom}</p>
                  <p className="font-medium text-white">
                    {name.trim() || '—'} {contact.trim() ? `· ${contact.trim()}` : ''}
                  </p>
                </div>
                {subject.trim() && (
                  <div>
                    <p className="text-xs text-slate-400">{t.subjectLabel}</p>
                    <p className="font-medium text-cyan-200">{subject.trim()}</p>
                  </div>
                )}
                <div className="rounded-xl border border-white/10 bg-white/5 p-4 min-h-[120px]">
                  <p className={`text-sm leading-relaxed whitespace-pre-wrap ${message.trim() ? 'text-slate-100' : 'text-slate-400'}`}>
                    {message.trim() || t.envelopeEmptyMsg}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-300">
              {t.envelopeTeamNote}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
