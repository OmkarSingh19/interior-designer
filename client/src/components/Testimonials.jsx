import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { testimonials } from '../data/content.js';

const transition = {
  type: 'spring',
  stiffness: 180,
  damping: 20
};

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentTestimonial = useMemo(() => testimonials[activeIndex], [activeIndex]);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="relative section-padding" aria-labelledby="testimonials-title">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,rgba(199,167,116,0.14),rgba(255,255,255,0.94)52%,rgba(245,242,237,1)100%)]" />
      <div className="pointer-events-none absolute -right-24 top-12 -z-10 h-72 w-72 rounded-full bg-gradient-amber blur-3xl opacity-35" />
      <div className="container-xl space-y-12">
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.5em] text-ink/60">Testimonials</p>
          <h2 id="testimonials-title" className="font-serif text-3xl leading-snug md:text-4xl">
            Kind Words from Discerning Clients
          </h2>
          <p className="text-base text-ink/60">
            Our patronage spans continents—united by a desire for spaces that resonate with lasting elegance.
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[32px] border border-white/30 bg-gradient-to-br from-white via-background/90 to-white/70 p-10 shadow-soft">
          <AnimatePresence mode="wait">
            <motion.article
              key={currentTestimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={transition}
              className="flex flex-col gap-8 text-ink/80"
            >
              <div className="flex items-center gap-4">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="h-16 w-16 rounded-full object-cover"
                  loading="lazy"
                />
                <div className="space-y-1 text-xs uppercase tracking-[0.3em] text-ink/60">
                  <p className="font-semibold text-ink/80">{currentTestimonial.name}</p>
                  <p>{currentTestimonial.title}</p>
                </div>
              </div>
              <p className="text-lg leading-relaxed">{currentTestimonial.quote}</p>
            </motion.article>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-ink/50">
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/10 transition hover:border-accent hover:text-accent"
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <div className="flex gap-2">
              {testimonials.map((testimonial, index) => (
                <span
                  key={testimonial.id}
                  className={`h-2 w-8 rounded-full transition ${
                    index === activeIndex ? 'bg-accent' : 'bg-ink/15'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/10 transition hover:border-accent hover:text-accent"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
