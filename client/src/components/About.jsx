import { motion } from 'framer-motion';
import { aboutHighlights } from '../data/content.js';

const fadeIn = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: 'easeOut' }
  }
};

const About = () => {
  return (
    <section id="about" className="relative section-padding" aria-labelledby="about-title">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(199,167,116,0.18),rgba(245,242,237,0.95)55%,rgba(245,242,237,1)100%)]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-72 w-72 rounded-full bg-gradient-amber blur-3xl opacity-40" />
      <div className="container-xl grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          className="relative overflow-hidden rounded-[32px] shadow-soft"
          initial={fadeIn.hidden}
          whileInView={fadeIn.visible}
          viewport={{ once: true, amount: 0.3 }}
        >
          <img
            src="https://images.unsplash.com/photo-1616628188505-4045f7eb508b?auto=format&fit=crop&w=1200&q=80"
            alt="Curated living room with sculptural furniture"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <span className="absolute inset-[12%] rounded-[26px] border border-white/20" aria-hidden="true" />
        </motion.div>

        <motion.div
          className="space-y-6"
          initial={fadeIn.hidden}
          whileInView={fadeIn.visible}
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-xs uppercase tracking-[0.5em] text-ink/60">Our Story</p>
          <h2 id="about-title" className="font-serif text-3xl leading-tight md:text-4xl">
            Crafting sanctuaries that embody quiet luxury and modern Indian minimalism.
          </h2>
          <p className="text-base text-ink/70">
            Born on the shores of Mumbai, HavenCraft Interiors curates cinematic environments where architecture,
            materiality, and emotion entwine. Our atelier partners with master artisans, lighting composers, and
            landscape designers to orchestrate cohesive experiences from concept narrative to final reveal.
          </p>
          <p className="text-base text-ink/70">
            We believe true luxury is felt in the silence between textures, the balance of light, and the ease of
            movement. Each commission is choreographed with bespoke palettes, custom furnishings, and holistic sensory
            programming for discerning residences, hospitality sanctuaries, and modern workplaces.
          </p>

          <div className="grid gap-4 rounded-[28px] border border-white/40 bg-white/70 p-6 shadow-soft backdrop-blur">
            <p className="text-xs uppercase tracking-[0.4em] text-ink/60">Why Choose HavenCraft</p>
            <ul className="grid gap-4 text-sm text-ink/80 md:grid-cols-2">
              {aboutHighlights.map(({ title, description }) => (
                <li key={title} className="rounded-2xl border border-transparent bg-background/60 p-4 transition hover:border-accent/40">
                  <h3 className="font-serif text-lg text-ink">{title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
