import React, { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { person, chatbotScript, CONFIG } from '../data/content.js';

function ResumeLink() {
  const disabled = !CONFIG.resumeUrl;
  return (
    <a
      href={disabled ? undefined : CONFIG.resumeUrl}
      aria-disabled={disabled}
      title={disabled ? 'Résumé link not configured yet' : 'Download résumé'}
      className={
        'inline-flex items-center gap-xs font-label-caps text-label-caps px-md py-sm rounded-lg border transition-colors ' +
        (disabled
          ? 'border-outline-variant/30 text-outline cursor-not-allowed opacity-50'
          : 'border-primary text-primary hover:bg-primary/10')
      }
    >
      <span className="material-symbols-outlined text-[18px]">download</span>
      Download Résumé (PDF)
    </a>
  );
}

function Chatbot() {
  const [askedIndexes, setAskedIndexes] = useState([]);
  const [conversation, setConversation] = useState([{ from: 'bot', text: chatbotScript.intro }]);
  const [pending, setPending] = useState(false);

  const ask = (index) => {
    if (askedIndexes.includes(index) || pending) return;
    const item = chatbotScript.questions[index];
    setConversation((c) => [...c, { from: 'user', text: item.q }]);
    setPending(true);
    setTimeout(() => {
      setConversation((c) => [...c, { from: 'bot', text: item.a }]);
      setAskedIndexes((a) => [...a, index]);
      setPending(false);
    }, 900);
  };

  return (
    <div className="glass-card rounded-xl overflow-hidden flex flex-col h-[420px]">
      <div className="bg-primary/10 p-md border-b border-outline-variant/30 flex items-center gap-sm">
        <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
        <span className="font-label-caps text-label-caps text-primary">Ask My AI Twin</span>
      </div>
      <div className="flex-1 p-md space-y-sm overflow-y-auto">
        {conversation.map((m, i) => (
          <div
            key={i}
            className={
              'p-sm rounded-lg text-sm font-body-md max-w-[85%] ' +
              (m.from === 'bot'
                ? 'bg-surface-container/60 border border-outline-variant/20 text-on-surface-variant'
                : 'bg-primary/10 text-primary ml-auto')
            }
          >
            {m.text}
          </div>
        ))}
        {pending && (
          <div className="p-sm rounded-lg text-sm font-body-md bg-surface-container/60 border border-outline-variant/20 text-on-surface-variant w-fit">
            …
          </div>
        )}
      </div>
      <div className="p-md border-t border-outline-variant/30 flex flex-wrap gap-2 bg-surface-container/30">
        {chatbotScript.questions.map((item, i) => (
          <button
            key={item.q}
            disabled={askedIndexes.includes(i) || pending}
            onClick={() => ask(i)}
            className="font-label-caps text-[10px] px-sm py-1.5 rounded-full border border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {item.q}
          </button>
        ))}
      </div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | fallback

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email.';
    if (!form.subject.trim()) e.subject = 'Please add a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const openMailClient = () => {
    const mailto = `mailto:${person.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    )}`;
    window.location.href = mailto;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const { serviceId, templateId, publicKey } = CONFIG.emailjs;
    if (!serviceId || !templateId || !publicKey) {
      setStatus('fallback');
      openMailClient();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
          },
        }),
      });
      if (!res.ok) throw new Error('EmailJS send failed');
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('fallback');
      openMailClient();
    }
  };

  return (
    <form onSubmit={onSubmit} className="glass-card p-lg rounded-xl space-y-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
        <div className="space-y-xs">
          <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="name">
            FULL NAME
          </label>
          <input
            id="name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full bg-surface-container border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-sm py-3 text-on-surface placeholder:text-outline-variant/50 transition-all"
            placeholder="Your name"
            maxLength={80}
          />
          {errors.name && <p className="text-error text-xs font-body-md">{errors.name}</p>}
        </div>
        <div className="space-y-xs">
          <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="email">
            EMAIL ADDRESS
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full bg-surface-container border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-sm py-3 text-on-surface placeholder:text-outline-variant/50 transition-all"
            placeholder="you@example.com"
            maxLength={120}
          />
          {errors.email && <p className="text-error text-xs font-body-md">{errors.email}</p>}
        </div>
      </div>
      <div className="space-y-xs">
        <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="subject">
          SUBJECT
        </label>
        <input
          id="subject"
          value={form.subject}
          onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
          className="w-full bg-surface-container border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-sm py-3 text-on-surface placeholder:text-outline-variant/50 transition-all"
          placeholder="What's this about?"
          maxLength={120}
        />
        {errors.subject && <p className="text-error text-xs font-body-md">{errors.subject}</p>}
      </div>
      <div className="space-y-xs">
        <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="message">
          MESSAGE
        </label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="w-full bg-surface-container border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-sm py-3 text-on-surface placeholder:text-outline-variant/50 transition-all"
          placeholder="Tell me a bit about the project or role…"
          maxLength={2000}
        />
        {errors.message && <p className="text-error text-xs font-body-md">{errors.message}</p>}
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-primary text-on-primary font-label-caps text-label-caps py-4 rounded-lg hover:shadow-[0_0_20px_rgba(173,198,255,0.4)] transition-all flex items-center justify-center gap-sm disabled:opacity-60"
      >
        {status === 'sending' ? 'SENDING…' : 'SEND MESSAGE'}
        <span className="material-symbols-outlined">send</span>
      </button>
      {status === 'sent' && (
        <p className="text-secondary font-code-sm text-code-sm text-center">Message sent — thanks for reaching out!</p>
      )}
      {status === 'fallback' && (
        <p className="text-on-surface-variant font-code-sm text-code-sm text-center">
          Direct sending isn't configured yet, so I opened your email client with the message pre-filled instead.
        </p>
      )}
    </form>
  );
}

export default function Contact() {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
      <Reveal className="mb-lg">
        <h1 className="font-display-lg text-[40px] md:text-display-lg text-primary mb-sm leading-tight max-w-2xl">
          Let's build something together
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-md">
          Whether it's a computer vision problem, an NLP system, or turning a trained model into something
          people can actually use — I'd like to hear about it.
        </p>
        <ResumeLink />
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
        <Reveal delay={180}>
          <Chatbot />
        </Reveal>
      </div>
    </div>
  );
}
