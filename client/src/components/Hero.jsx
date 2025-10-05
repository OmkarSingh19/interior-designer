import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut', delay }
  })
};

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1600&q=80"
        >
          <source src="https://cdn.coverr.co/videos/coverr-a-modern-living-room-9479/1080p.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black/75 via-black/45 to-black/20" />
      <div className="pointer-events-none absolute -left-40 top-24 z-10 h-96 w-96 rounded-full bg-gradient-amber blur-3xl opacity-60" />
      <div className="pointer-events-none absolute right-[-8rem] bottom-8 z-10 h-80 w-80 rounded-full bg-gradient-amber blur-3xl opacity-50" />

      <div className="container-xl relative z-20 grid max-w-2xl gap-4 py-32 text-white">
        <motion.p
          className="text-xs uppercase tracking-[0.6em] text-white/70"
          initial={fadeUp.hidden}
          animate={fadeUp.visible(0.1)}
        >
          Cinematic Interiors | India & Beyond
        </motion.p>
        <motion.h1
          id="hero-title"
          className="font-serif text-4xl leading-tight tracking-tight text-white md:text-5xl lg:text-6xl"
          initial={fadeUp.hidden}
          animate={fadeUp.visible(0.2)}
        >
          Quiet Luxury, Meticulously Composed for Modern Living
        </motion.h1>
        <motion.p
          className="text-base text-white/75 md:text-lg"
          initial={fadeUp.hidden}
          animate={fadeUp.visible(0.35)}
        >
          We choreograph immersive environments with bespoke architecture, couture furnishings, and sensory layers that
          feel both contemporary and timeless.
        </motion.p>

        <motion.div
          className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.6em] text-white/50"
          initial={fadeUp.hidden}
          animate={fadeUp.visible(0.6)}
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30">
            ↓
          </span>
          Scroll to Discover
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
