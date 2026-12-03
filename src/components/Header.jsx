import { useEffect, useState } from 'react';
import { MenuIcon, CloseIcon, FileIcon } from './icons';
import { personalInfo } from '../data/mock';

const RESUME_URL = 'https://drive.google.com/file/d/1OYbuD4SnNmj66oBbIUDphRdyuQofLS5t/view?usp=sharing';

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
];

/* Split header: section links on the left, the GJ mark centred, résumé on the
   right. It gains a hairline and a frosted ground once the page scrolls. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const navLink =
    'inline-flex items-center h-9 px-3.5 rounded-full text-[15px] font-medium text-muted transition-colors duration-150 hover:text-ink hover:bg-surface';

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-200 ${
        scrolled || open ? 'bg-white/95 shadow-[0_1px_0_var(--hairline)]' : 'bg-transparent'
      }`}
    >
      <div className="container-page grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <nav aria-label="Sections" className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={navLink}>{l.label}</a>
          ))}
        </nav>
        <button
          type="button"
          className="md:hidden justify-self-start grid h-10 w-10 place-items-center rounded-full bg-surface text-ink transition-colors hover:bg-surface-2"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>

        <a
          href="#hero"
          className="group flex items-center gap-2.5 rounded-full"
          aria-label="Garvit Joshi, back to top"
          onClick={() => setOpen(false)}
        >
          <img
            src={personalInfo.avatar}
            alt=""
            width="36"
            height="36"
            className="h-9 w-9 rounded-full bg-surface-2 object-cover shadow-[0_0_0_1px_var(--hairline)] transition-transform duration-200 ease-out-strong group-hover:-rotate-6"
          />
          <span className="hidden sm:inline font-display text-[16px] font-semibold tracking-[-0.02em]">Garvit Joshi</span>
        </a>

        <div className="justify-self-end">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[15px] font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-[#2a2a2a] active:scale-[0.97]"
          >
            <FileIcon className="h-4 w-4 [--kd-b:#536177]" />
            Résumé
          </a>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Sections" className="md:hidden container-page pb-4">
          <ul className="grid gap-1 border-t border-[var(--hairline)] pt-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center rounded-md px-3 text-[17px] font-medium text-ink hover:bg-surface"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
