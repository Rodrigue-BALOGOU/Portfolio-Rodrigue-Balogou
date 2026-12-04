'use client';

import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useI18n } from '@/lib/i18n';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ui/ScrollReveal';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const { locale, t } = useI18n();
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    opportunityType: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_qmx154g';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_cwfu311';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'QsP2rXffpnvdFauR5';

    // Fallback to mailto if EmailJS is not configured yet
    if (!serviceId || serviceId.includes('XXXXXXX') || !templateId || !publicKey) {
      const subject = encodeURIComponent(
        `[Portfolio] ${formData.opportunityType || 'Inquiry'} — ${formData.name}`
      );
      const body = encodeURIComponent(
        `Nom : ${formData.name}\nEmail : ${formData.email}\nSujet : ${formData.opportunityType}\n\nMessage :\n${formData.message}`
      );
      window.open(`mailto:Balogourodrigue2@gmail.com?subject=${subject}&body=${body}`);
      setStatus('success');
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          opportunity_type: formData.opportunityType || 'General',
          message: formData.message,
          reply_to: formData.email,
        },
        { publicKey }
      );
      setStatus('success');
      setFormData({ name: '', email: '', opportunityType: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('Balogourodrigue2@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-28 px-6 relative bg-white/[0.01]">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          number="05"
          label={{ en: 'CONNECT', fr: 'CONTACT' }}
          title={{
            en: 'Ready to Fortify Your Team',
            fr: 'Prêt à Renforcer Vos Équipes',
          }}
          subtitle={{
            en: 'Actively seeking SecOps, SOC analyst, or systems & network security internship/apprenticeship roles.',
            fr: 'À la recherche active d\u2019un stage ou d\u2019une alternance en SecOps, analyse SOC ou sécurité des systèmes.',
          }}
          locale={locale}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Quick Contact & Direct Links */}
          <div className="md:col-span-5 space-y-6">
            <ScrollReveal direction="left">
              <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] space-y-4">
                <span className="font-mono text-xs uppercase tracking-widest text-violet-400 font-semibold">
                  {t({ en: 'Direct Reach', fr: 'Contact Direct' })}
                </span>
                <p className="text-sm text-white/70 leading-relaxed">
                  {t({
                    en: 'Fill the form or reach out directly. I respond within 24 hours.',
                    fr: 'Utilisez le formulaire ou contactez-moi directement. Je r\u00e9ponds sous 24h.',
                  })}
                </p>

                <div className="pt-2 space-y-3">
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                    <span className="font-mono text-xs text-white/80 select-all truncate">
                      Balogourodrigue2@gmail.com
                    </span>
                    <button
                      onClick={handleCopyEmail}
                      className="px-2.5 py-1 rounded-md bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-cyan-400 transition-colors shrink-0"
                    >
                      {copied ? t({ en: 'Copied!', fr: 'Copi\u00e9\u00a0!' }) : t({ en: 'Copy', fr: 'Copier' })}
                    </button>
                  </div>

                  <a
                    href="https://linkedin.com/in/rodrigue-balogou-73329a349"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-violet-500/30 flex items-center justify-between text-xs font-mono text-white/80 hover:text-white transition-colors"
                  >
                    <span>linkedin.com/in/rodrigue-balogou</span>
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Availability */}
              <div className="p-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.02] space-y-2">
                <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>{t({ en: 'Mobility & Availability', fr: 'Mobilit\u00e9 & Disponibilit\u00e9' })}</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  {t({
                    en: 'Available for on-site positions in Benin or full-remote roles across Europe/Africa/Americas.',
                    fr: 'Disponible en pr\u00e9sentiel au B\u00e9nin ou en t\u00e9l\u00e9travail \u00e0 l\u2019international (Europe, Afrique, Am\u00e9rique).',
                  })}
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7">
            <ScrollReveal direction="right">
              {status === 'success' ? (
                /* SUCCESS STATE */
                <div className="p-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.04] flex flex-col items-center justify-center gap-4 text-center min-h-[320px]">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24" className="text-emerald-400">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-emerald-400 font-bold text-base font-mono">
                      {t({ en: 'Message sent!', fr: 'Message envoy\u00e9\u00a0!' })}
                    </p>
                    <p className="text-white/50 text-xs mt-1">
                      {t({ en: "I'll get back to you within 24h.", fr: 'Je vous r\u00e9ponds sous 24h.' })}
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-2 px-4 py-2 rounded-lg border border-white/10 hover:border-white/30 text-xs font-mono text-white/60 hover:text-white transition-colors"
                  >
                    {t({ en: 'Send another', fr: 'Envoyer un autre' })}
                  </button>
                </div>
              ) : (
                /* FORM STATE */
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="p-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-white/50 uppercase tracking-wider">
                        {t({ en: 'Your Name', fr: 'Votre Nom' })} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t({ en: 'Full name', fr: 'Nom et pr\u00e9nom' })}
                        disabled={status === 'sending'}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-white/20 disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-white/50 uppercase tracking-wider">
                        {t({ en: 'Email Address', fr: 'Adresse Email' })} *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={t({ en: 'name@company.com', fr: 'nom@entreprise.com' })}
                        disabled={status === 'sending'}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-white/20 disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-white/50 uppercase tracking-wider">
                      {t({ en: 'Opportunity / Subject', fr: "Type d\u2019Opportunit\u00e9 / Objet" })}
                    </label>
                    <select
                      value={formData.opportunityType}
                      onChange={(e) => setFormData({ ...formData, opportunityType: e.target.value })}
                      disabled={status === 'sending'}
                      className="w-full px-4 py-3 rounded-xl bg-[#0c0c1c] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-violet-500 transition-all disabled:opacity-50"
                    >
                      <option value="">{t({ en: 'Select an opportunity...', fr: 'S\u00e9lectionnez une option...' })}</option>
                      <option value="Internship / Alternance">{t({ en: 'Cybersecurity Internship / Apprenticeship', fr: 'Stage / Alternance Cybers\u00e9curit\u00e9' })}</option>
                      <option value="SOC / SecOps Role">{t({ en: 'SOC / SecOps Position', fr: 'Poste SOC / SecOps' })}</option>
                      <option value="Systems & Network Admin">{t({ en: 'Systems & Network Admin Position', fr: 'Poste Administrateur Syst\u00e8mes & R\u00e9seaux' })}</option>
                      <option value="Technical Collaboration">{t({ en: 'Technical Collaboration / Open Source', fr: 'Collaboration Technique / Open Source' })}</option>
                      <option value="Other">{t({ en: 'Other Inquiries', fr: 'Autre Demande' })}</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-white/50 uppercase tracking-wider">
                      {t({ en: 'Message', fr: 'Message' })} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      disabled={status === 'sending'}
                      placeholder={t({
                        en: 'Describe your team requirements or project context...',
                        fr: 'D\u00e9crivez les besoins de votre \u00e9quipe ou votre projet...',
                      })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-white/20 resize-none disabled:opacity-50"
                    />
                  </div>

                  {/* Error Banner */}
                  {status === 'error' && (
                    <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
                      <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {t({
                        en: 'Sending failed. Please copy the email above and write directly.',
                        fr: "\u00c9chec d\u2019envoi. Copiez l\u2019email ci-dessus et \u00e9crivez directement.",
                      })}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-violet-600/30 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <svg className="animate-spin" width="16" height="16" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        <span>{t({ en: 'Sending...', fr: 'Envoi en cours...' })}</span>
                      </>
                    ) : (
                      <>
                        <span>{t({ en: 'Send Message', fr: 'Envoyer le Message' })}</span>
                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
