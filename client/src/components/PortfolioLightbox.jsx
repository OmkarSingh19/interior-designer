import { AnimatePresence, motion } from 'framer-motion';
import BeforeAfterSlider from './BeforeAfterSlider.jsx';

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
};

const modal = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const PortfolioLightbox = ({ project, onClose }) => {
  if (!project) return null;

  const { title, location, description, gallery, beforeAfter, caseStudyUrl } = project;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur"
          variants={backdrop}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.article
            className="relative max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-[32px] border border-white/20 bg-background/95 p-8 shadow-soft"
            variants={modal}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-ink/60 transition hover:border-accent hover:text-accent"
              aria-label="Close project preview"
            >
              ×
            </button>

            <div className="space-y-6 pr-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.4em] text-ink/50">Case Study</p>
                <h3 className="font-serif text-3xl text-ink">{title}</h3>
                {location && <p className="text-sm uppercase tracking-[0.35em] text-ink/50">{location}</p>}
                <p className="text-base text-ink/70">{description}</p>
              </div>

              {gallery && gallery.length > 0 && (
                <div className="grid gap-4 md:grid-cols-2">
                  {gallery.map((image, index) => (
                    <motion.img
                      key={image}
                      src={image}
                      alt={`${title} view ${index + 1}`}
                      className="h-56 w-full rounded-2xl object-cover"
                      loading="lazy"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    />
                  ))}
                </div>
              )}

              {beforeAfter && (
                <BeforeAfterSlider before={beforeAfter.before} after={beforeAfter.after} />
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={caseStudyUrl}
                  className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:-translate-y-0.5 hover:shadow-soft"
                >
                  View Full Case Study
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-full border border-ink/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink/70 transition hover:border-accent hover:text-accent"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PortfolioLightbox;
