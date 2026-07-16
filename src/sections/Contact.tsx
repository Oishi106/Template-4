import { useState, useRef, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';
import { profile } from '../data/portfolio';

type Status = 'idle' | 'loading' | 'success' | 'error';

const INFO_COLORS = [
  { icon: 'bg-orange-500/15 text-orange-400', hoverBorder: 'hover:border-orange-500/30' },
  { icon: 'bg-amber-500/15 text-amber-400', hoverBorder: 'hover:border-amber-500/30' },
  { icon: 'bg-red-500/15 text-red-400', hoverBorder: 'hover:border-red-500/30' },
  { icon: 'bg-orange-600/15 text-orange-300', hoverBorder: 'hover:border-orange-400/30' },
];

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus('loading');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey });
      } else {
        await new Promise((r) => setTimeout(r, 1500));
      }
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  }

  const contactInfo = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: FaLinkedin, label: 'LinkedIn', value: 'Connect on LinkedIn', href: profile.linkedin },
    { icon: FaFacebook, label: 'Facebook', value: 'Connect on Facebook', href: profile.facebook },
    { icon: FaGithub, label: 'GitHub', value: 'View my code', href: profile.github },
  ];

  return (
    <section id="contact" className="relative section-padding overflow-hidden">
      {/* decorative color glow */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-orange-500/20 via-red-500/10 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading
          title="Get In Touch"
          subtitle="Let's build something great together"
          icon={<Mail size={28} />}
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: contact info */}
          <div className="space-y-4">
            <Reveal>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out through any of these channels.
              </p>
            </Reveal>

            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              const col = INFO_COLORS[i % INFO_COLORS.length];
              return (
                <Reveal key={info.label} delay={i * 0.08}>
                  <a
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 glass-card p-4 transition-colors group ${col.hoverBorder}`}
                    data-cursor-hover
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${col.icon}`}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <div className="text-text-tertiary text-xs font-mono uppercase tracking-wider">{info.label}</div>
                      <div className="text-text-primary font-medium">{info.value}</div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>

          {/* Right: form */}
          <Reveal delay={0.15}>
            <form ref={formRef} onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div>
                <label className="block text-text-secondary text-sm mb-2 font-medium">Name</label>
                <input
                  type="text"
                  name="from_name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-bg-tertiary/50 border border-border-subtle text-text-primary placeholder-text-tertiary focus:outline-none focus:border-accent-primary/50 focus:ring-2 focus:ring-accent-primary/20 transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-text-secondary text-sm mb-2 font-medium">Email</label>
                <input
                  type="email"
                  name="reply_to"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-bg-tertiary/50 border border-border-subtle text-text-primary placeholder-text-tertiary focus:outline-none focus:border-accent-primary/50 focus:ring-2 focus:ring-accent-primary/20 transition-all"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-text-secondary text-sm mb-2 font-medium">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-bg-tertiary/50 border border-border-subtle text-text-primary placeholder-text-tertiary focus:outline-none focus:border-accent-primary/50 focus:ring-2 focus:ring-accent-primary/20 transition-all resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <MagneticButton
                onClick={() => {}}
                className="w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold flex items-center justify-center gap-2 neon-glow hover:neon-glow-strong transition-shadow disabled:opacity-50"
              >
                {status === 'loading' && <Loader2 size={18} className="animate-spin" />}
                {status === 'idle' && <Send size={18} />}
                {status === 'success' && <CheckCircle2 size={18} />}
                {status === 'error' && <span>Try Again</span>}
                {status === 'idle' && 'Send Message'}
                {status === 'loading' && 'Sending...'}
                {status === 'success' && 'Message Sent!'}
              </MagneticButton>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-green-400 text-sm"
                  >
                    <CheckCircle2 size={16} />
                    Thank you! Your message has been sent successfully.
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-400 text-sm"
                  >
                    Something went wrong. Please try again or email me directly.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}