import { useEffect, useState } from 'react';
import { navigationLinks } from '../data/content.js';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleNavClick = () => setIsOpen(false);

  const linkTone = 'text-black';
  const brandTone = 'text-black hover:text-black/80';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-500 ease-out ${
        isScrolled
          ? 'bg-background/90 shadow-soft backdrop-blur-xl'
          : 'bg-gradient-to-b from-black/30 via-black/5 to-transparent backdrop-blur-md'
      }`}
    >
      <div className="container-xl flex items-center justify-between gap-6 py-5">
        <a
          href="#home"
          className={`font-serif text-lg uppercase tracking-[0.4em] transition ${brandTone}`}
        >
          HavenCraft
        </a>

        <nav aria-label="Primary navigation" className="hidden gap-8 lg:flex">
          <ul className={`flex items-center gap-8 text-xs font-medium uppercase tracking-[0.28em] ${linkTone}`}>
            {navigationLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="group relative pb-1 transition duration-300 hover:text-accent focus-visible:text-accent"
                >
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="hidden items-center justify-center rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.32em] transition hover:-translate-y-0.5 hover:shadow-soft bg-sky-400 text-white hover:bg-sky-500 lg:inline-flex"
        >
          Book a Consultation
        </a>

        <button
          type="button"
          className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition lg:hidden ${
            isScrolled
              ? 'border-ink/10 text-ink/70 hover:border-accent hover:text-accent'
              : 'border-white/30 text-white/80 hover:border-white hover:text-white'
          }`}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={toggleMenu}
        >
          <span
            className={`absolute h-0.5 w-5 bg-current transition ${
              isOpen ? 'translate-y-0 rotate-45' : '-translate-y-1.5'
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 bg-current transition ${
              isOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 bg-current transition ${
              isOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'
            }`}
          />
        </button>
      </div>

      <div
        className={`lg:hidden ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        } transition-all duration-500 ease-out`}
      >
        <nav
          aria-label="Mobile navigation"
          className="container-xl mb-6 rounded-3xl border border-ink/10 bg-white/95 shadow-soft backdrop-blur-xl"
        >
          <ul className="flex flex-col gap-3 px-6 py-6 text-xs font-medium uppercase tracking-[0.3em] text-black">
            {navigationLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={handleNavClick}
                  className="flex items-center justify-between rounded-full px-4 py-3 transition hover:bg-neutral/30 hover:text-accent"
                >
                  {label}
                  <span className="text-base">&rarr;</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-sky-400 px-5 py-3 text-white transition hover:-translate-y-0.5 hover:bg-sky-500"
              >
                Book a Consultation
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
