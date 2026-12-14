import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, CONTACTS } from '../data/contacts';
import MagneticButton from './MagneticButton';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: '3D Studio', href: '#showcase-3d' },
  { label: 'Kitchens', href: '#kitchen-spotlight' },
  { label: 'Transformations', href: '#before-after' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setDrawerOpen(false);
    const scrollTarget = () => {
      const el = document.querySelector(href);
      if (!el) return;
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -76, duration: 1.05 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollTarget, 120);
    } else {
      scrollTarget();
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[70] transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#E8DCCB] bg-[#FAF6F0]/92 py-2.5 shadow-[0_10px_32px_rgba(122,75,42,0.1)] backdrop-blur-xl'
            : 'border-b border-[#E8DCCB]/70 bg-[#FAF6F0]/80 py-3.5 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={() => window.__lenis?.scrollTo(0)}
            className="group flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8DCCB] bg-white shadow-sm transition group-hover:border-[#B8532B]">
              <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none">
                <path
                  d="M12 20L19 44L26 27L33 44L39 20"
                  stroke="#2B1D16"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M40 44V20L47 32L54 20V44"
                  stroke="#B8532B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <span className="block font-display text-base font-bold tracking-wide text-[#2B1D16] sm:text-lg">
                {BUSINESS.shortName}{' '}
                <span className="text-[#7A4B2A]">FURNITURE</span>
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.25em] text-[#6F5E52] sm:block">
                Ravet · Pimpri-Chinchwad
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-sm font-medium text-[#2B1D16]/85 transition hover:text-[#B8532B] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-brand-gradient after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={CONTACTS[0].telHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#7A4B2A]/35 bg-white px-3.5 py-2 text-xs font-medium text-[#2B1D16] transition hover:border-[#B8532B] hover:text-[#B8532B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#B8532B]" />
              <span>{CONTACTS[0].phone}</span>
            </a>
            <MagneticButton
              as="a"
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="rounded-full bg-brand-gradient px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(184,83,43,0.28)]"
            >
              Free Quote
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8DCCB] bg-white text-[#2B1D16] shadow-sm lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-in Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-[#2B1D16]/45 backdrop-blur-sm lg:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[82%] max-w-sm flex-col justify-between bg-[#FAF6F0] p-6 text-[#2B1D16] shadow-2xl border-l border-[#E8DCCB]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E8DCCB] pb-4">
                  <span className="font-display text-lg font-bold text-[#2B1D16]">
                    WOOD MASTER
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close menu"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8DCCB] bg-white text-[#2B1D16]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-2">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx }}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="rounded-xl px-4 py-3 text-base font-medium text-[#2B1D16] transition hover:bg-[#F3EADD] hover:text-[#B8532B]"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[#E8DCCB] pt-5">
                <p className="text-xs uppercase tracking-widest text-[#7A4B2A]">Direct Contacts</p>
                {CONTACTS.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl border border-[#E8DCCB] bg-white px-3.5 py-2.5 shadow-sm"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#2B1D16]">{c.name}</p>
                      <p className="text-xs text-[#6F5E52]">{c.displayPhone}</p>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={c.telHref}
                        aria-label={`Call ${c.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E8DCCB] bg-[#FAF6F0] text-[#2B1D16]"
                      >
                        <Phone className="h-4 w-4 text-[#B8532B]" />
                      </a>
                      <a
                        href={c.whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`WhatsApp ${c.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#25D366] text-white"
                      >
                        <FaWhatsapp className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
