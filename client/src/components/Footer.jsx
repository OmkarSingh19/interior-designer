import { PiInstagramLogoFill, PiPinterestLogoFill, PiLinkedinLogoFill } from 'react-icons/pi';

const socialLinks = [
  { href: '#', label: 'Instagram', icon: PiInstagramLogoFill },
  { href: '#', label: 'Pinterest', icon: PiPinterestLogoFill },
  { href: '#', label: 'LinkedIn', icon: PiLinkedinLogoFill }
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink/95 py-8 text-white/70">
      <div className="container-xl flex flex-col items-center justify-between gap-6 text-center text-xs uppercase tracking-[0.3em] md:flex-row md:text-left">
        <p>&copy; {year} HavenCraft Interiors India Pvt. Ltd. All Rights Reserved.</p>
        <div className="flex items-center gap-4">
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-accent hover:text-accent"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
