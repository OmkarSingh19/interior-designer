import { useState } from 'react';
import { motion } from 'framer-motion';

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

const initialState = {
  name: '',
  email: '',
  service: 'Interior Architecture',
  message: '',
};

const Contact = () => {
  const [formData, setFormData] = useState(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody?.error?.message ?? 'Something went wrong');
      }

      setFeedback({ type: 'success', message: 'Thank you. We will be in touch shortly.' });
      setFormData(initialState);
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'Unable to submit inquiry right now.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative section-padding" aria-labelledby="contact-title">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(199,167,116,0.12),rgba(245,242,237,0.95)60%,rgba(245,242,237,1)100%)]" />
      <div className="pointer-events-none absolute left-[-4rem] bottom-8 -z-10 h-72 w-72 rounded-full bg-gradient-amber blur-3xl opacity-35" />
      <div className="container-xl grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs uppercase tracking-[0.5em] text-ink/60">Contact</p>
          <h2 id="contact-title" className="font-serif text-3xl leading-snug md:text-4xl">
            Let’s Curate Your Next Masterpiece
          </h2>
          <p className="max-w-xl text-base text-ink/70">
            Share your aspirations and we will craft a bespoke experience tailored to your lifestyle, brand, or
            clientele. A dedicated curator will respond within one business day.
          </p>
          <div className="grid gap-4 text-sm text-ink/70">
            <p className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/12 text-accent">📍</span>
              4th Floor, The Oberon, Linking Road, Bandra West, Mumbai 400050
            </p>
            <p className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/12 text-accent">☎</span>
              +91 22 4897 2200
            </p>
            <p className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/12 text-accent">✉</span>
              concierge@havencraft.in
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+912248972200"
              className="inline-flex items-center justify-center rounded-full border border-ink/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.32em] text-ink/70 transition hover:border-accent hover:text-accent"
            >
              Call Studio
            </a>
            <a
              href="https://wa.me/919619002200"
              className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-[0.32em] text-white transition hover:-translate-y-0.5 hover:shadow-soft"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Concierge
            </a>
          </div>

          <motion.div
            className="overflow-hidden rounded-[28px] border border-white/40 shadow-soft"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <img
              src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1200&q=80"
              alt="Aerial view of Mumbai's Bandra West neighborhood"
              className="h-56 w-full object-cover"
              loading="lazy"
            />
          </motion.div>
        </motion.div>

        <motion.form
          className="grid gap-5 rounded-[32px] border border-white/40 bg-gradient-to-br from-white via-white/90 to-background/70 p-8 shadow-soft"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          aria-label="Contact form"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-2 text-xs uppercase tracking-[0.3em] text-ink/60">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your Name"
              className="rounded-full border border-neutral/60 bg-white/80 px-5 py-3 text-sm text-ink/80 transition focus:border-accent focus:outline-none"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2 text-xs uppercase tracking-[0.3em] text-ink/60">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="rounded-full border border-neutral/60 bg-white/80 px-5 py-3 text-sm text-ink/80 transition focus:border-accent focus:outline-none"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2 text-xs uppercase tracking-[0.3em] text-ink/60">
            <label htmlFor="service">Service of Interest</label>
            <select
              id="service"
              name="service"
              className="rounded-full border border-neutral/60 bg-white/80 px-5 py-3 text-sm text-ink/80 transition focus:border-accent focus:outline-none"
              value={formData.service}
              onChange={handleChange}
            >
              <option>Interior Architecture</option>
              <option>Luxury Furnishing</option>
              <option>Lighting Design</option>
              <option>Styling &amp; Staging</option>
            </select>
          </div>
          <div className="grid gap-2 text-xs uppercase tracking-[0.3em] text-ink/60">
            <label htmlFor="message">Project Details</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Tell us about your vision"
              className="rounded-3xl border border-neutral/60 bg-white/80 px-5 py-4 text-sm text-ink/80 transition focus:border-accent focus:outline-none"
              required
              value={formData.message}
              onChange={handleChange}
            />
          </div>
          {feedback && (
            <p
              className={`text-sm ${
                feedback.type === 'success' ? 'text-emerald-600' : 'text-red-600'
              }`}
            >
              {feedback.message}
            </p>
          )}
          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.32em] text-white transition hover:-translate-y-0.5 hover:shadow-soft"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending…' : 'Submit Inquiry'}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
