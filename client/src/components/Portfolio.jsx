import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioFilters, portfolioProjects } from '../data/content.js';
import PortfolioLightbox from './PortfolioLightbox.jsx';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return portfolioProjects;
    return portfolioProjects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="portfolio" className="relative section-padding" aria-labelledby="portfolio-title">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(199,167,116,0.14),rgba(245,242,237,0.94)50%,rgba(245,242,237,1)100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-12 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-gradient-amber blur-3xl opacity-35" />
      <div className="container-xl space-y-12">
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.5em] text-ink/60">Portfolio</p>
          <h2 id="portfolio-title" className="font-serif text-3xl leading-snug md:text-4xl">
            A Gallery of Signature Projects
          </h2>
          <p className="text-base text-ink/60">
            Explore our curated anthology of residences, hospitality destinations, and commercial statements—each
            orchestrated with bespoke precision.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {portfolioFilters.map((filter) => {
            const label = filter.charAt(0).toUpperCase() + filter.slice(1);
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-6 py-2 text-xs font-semibold uppercase tracking-[0.3em] transition ${
                  isActive
                    ? 'border-accent bg-accent text-white shadow-soft/40'
                    : 'border-neutral/60 bg-white/75 text-ink/70 hover:border-accent hover:text-accent'
                }`}
                aria-pressed={isActive}
              >
                {label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <motion.figure
                layout
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="group relative overflow-hidden rounded-[28px] shadow-soft"
                data-category={project.category}
                onClick={() => setActiveProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActiveProject(project);
                  }
                }}
              >
                <img
                  src={project.cover}
                  alt={project.title}
                  loading="lazy"
                  className="h-80 w-full object-cover transition duration-[800ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 z-10 p-8 text-white opacity-0 transition duration-500 group-hover:opacity-100">
                  <span className="text-xs uppercase tracking-[0.4em] text-white/60">{project.category}</span>
                  <h3 className="mt-3 font-serif text-2xl">{project.title}</h3>
                  {project.location && (
                    <p className="mt-2 text-[0.7rem] uppercase tracking-[0.4em] text-white/60">
                      {project.location}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-white/70">{project.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white">
                    View Project <span className="text-base">↗</span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <PortfolioLightbox project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};

export default Portfolio;
