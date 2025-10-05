import { motion } from 'framer-motion';
import { services } from '../data/content.js';

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const card = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    rotateX: 0,
    boxShadow: '0 24px 60px rgba(31, 27, 25, 0.1)',
    transition: { duration: 0.6, ease: 'easeOut' }
  },
  hover: (index) => ({
    y: -18,
    x: index % 2 === 0 ? -16 : 16,
    scale: 1.05,
    rotateX: -4,
    boxShadow: '0 42px 90px rgba(199, 167, 116, 0.34)',
    transition: {
      type: 'spring',
      stiffness: 220,
      damping: 18
    }
  })
};

const highlightVariants = {
  hidden: { x: '-110%' },
  visible: { x: '-110%' },
  hover: {
    x: '0%',
    transition: { duration: 0.5, ease: 'easeOut' }
  }
};

const contentVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' }
  },
  hover: {
    y: -6,
    transition: { type: 'spring', stiffness: 260, damping: 20 }
  }
};

const iconVariants = {
  hidden: {
    scale: 0.9,
    rotate: 0,
    backgroundColor: 'rgba(199, 167, 116, 0)',
    color: 'rgba(199, 167, 116, 1)',
    opacity: 0
  },
  visible: {
    scale: 1,
    rotate: 0,
    backgroundColor: 'rgba(199, 167, 116, 0.12)',
    color: 'rgba(199, 167, 116, 1)',
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' }
  },
  hover: {
    scale: 1.12,
    rotate: -8,
    backgroundColor: 'rgba(199, 167, 116, 1)',
    color: '#ffffff',
    transition: { type: 'spring', stiffness: 240, damping: 16 }
  }
};

const Services = () => (
  <section id="services" className="relative section-padding" aria-labelledby="services-title">
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(199,167,116,0.16),rgba(255,255,255,0.95)55%,rgba(245,242,237,1)100%)]" />
    <div className="pointer-events-none absolute -left-28 top-16 -z-10 h-72 w-72 rounded-full bg-gradient-amber blur-3xl opacity-35" />
    <div className="container-xl space-y-12">
      <div className="mx-auto max-w-2xl text-center space-y-4">
        <p className="text-xs uppercase tracking-[0.5em] text-ink/60">Services</p>
        <h2 id="services-title" className="font-serif text-3xl leading-snug md:text-4xl">
          Curated Experiences Tailored to Your Vision
        </h2>
        <p className="text-base text-ink/60">
          Holistic design journeys that orchestrate architecture, mood, and detail—all with the poise of quiet luxury.
        </p>
      </div>

      <motion.div
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {services.map(({ icon: Icon, title, description, tagline }, index) => (
          <motion.article
            key={title}
            custom={index}
            variants={card}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            whileHover="hover"
            whileTap="hover"
            className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/30 bg-gradient-to-br from-white via-background/95 to-white/70 px-8 py-10"
          >
            <motion.span
              variants={highlightVariants}
              className="pointer-events-none absolute inset-0 -z-10 translate-x-[-110%] bg-gradient-to-r from-accent/18 via-accent/6 to-transparent"
              initial="hidden"
              animate="visible"
            />
            <motion.div variants={contentVariants} className="flex flex-col gap-4">
              <motion.span
                variants={iconVariants}
                className="flex h-16 w-16 items-center justify-center rounded-full text-3xl"
              >
                <Icon />
              </motion.span>
              <div className="space-y-1">
                <h3 className="font-serif text-xl text-ink transition-transform duration-500 group-hover:translate-x-1">
                  {title}
                </h3>
                <p className="text-[0.68rem] uppercase tracking-[0.4em] text-ink/50 transition-transform duration-500 group-hover:translate-x-1">
                  {tagline}
                </p>
              </div>
              <p className="text-sm text-ink/70 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-ink/80">
                {description}
              </p>
            </motion.div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Services;
