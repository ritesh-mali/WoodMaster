import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import { BUSINESS, CONTACTS } from '../data/contacts';
import { SERVICES } from '../data/services';

export default function Footer() {
  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el && window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#2A1B14] text-[#FAF6F0] pt-16 pb-24 md:pb-10">
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#C79A6B]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#D4A24C]/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-[#C79A6B]/20 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C79A6B]/40 bg-[#3B261C]">
                <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none">
                  <path
                    d="M12 20L19 44L26 27L33 44L39 20"
                    stroke="#FAF6F0"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M40 44V20L47 32L54 20V44"
                    stroke="#D4A24C"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold tracking-wide text-[#FAF6F0]">
                  {BUSINESS.name}
                </h3>
                <p className="text-xs text-[#C79A6B]">{BUSINESS.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#FAF6F0]/75">
              Ravet &amp; Pimpri-Chinchwad’s trusted turnkey studio for solid wood furniture, modular kitchens, POP ceilings, painting, and civil interiors.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { icon: FaInstagram, label: 'Instagram', href: '#contact' },
                { icon: FaFacebookF, label: 'Facebook', href: '#contact' },
                { icon: FaYoutube, label: 'YouTube', href: '#contact' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C79A6B]/25 bg-white/5 text-[#FAF6F0]/80 transition hover:border-[#D4A24C] hover:bg-[#B8532B] hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-display text-base font-semibold text-[#D4A24C]">
              Explore Studio
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/80">
              {[
                { label: 'Interactive 3D Studio', id: '#showcase-3d' },
                { label: 'Modular Kitchen Spotlight', id: '#kitchen-spotlight' },
                { label: 'Before & After Transformations', id: '#before-after' },
                { label: 'Project Portfolio', id: '#portfolio' },
                { label: 'Our 5-Step Process', id: '#process' },
                { label: 'Client Reviews', id: '#testimonials' },
                { label: 'Request Free Quote', id: '#contact' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="transition hover:text-[#D4A24C]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 font-display text-base font-semibold text-[#D4A24C]">
              Our 9 Services
            </h4>
            <ul className="grid grid-cols-1 gap-2 text-sm text-[#FAF6F0]/80">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="transition hover:text-[#D4A24C]"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contacts & Address */}
          <div className="space-y-4">
            <h4 className="font-display text-base font-semibold text-[#D4A24C]">
              Showroom &amp; Contacts
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-[#FAF6F0]/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A24C]" />
              <span>{BUSINESS.address}</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#FAF6F0]/80">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C79A6B]" />
              <div>
                {BUSINESS.hours.map((h) => (
                  <p key={h.days}>
                    <span className="text-[#FAF6F0]">{h.days}:</span> {h.time}
                  </p>
                ))}
              </div>
            </div>
            <div className="space-y-2 pt-1">
              {CONTACTS.map((c) => (
                <div key={c.id} className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#FAF6F0]">
                    {c.name}: <span className="text-[#C79A6B]">{c.phone}</span>
                  </span>
                  <div className="flex gap-1.5">
                    <a
                      href={c.telHref}
                      aria-label={`Call ${c.name}`}
                      className="rounded-md bg-white/10 p-1.5 hover:bg-[#B8532B]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={c.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`WhatsApp ${c.name}`}
                      className="rounded-md bg-[#25D366]/85 p-1.5 hover:bg-[#25D366]"
                    >
                      <FaWhatsapp className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center text-xs text-[#FAF6F0]/55 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. Crafted for Pune &amp; PCMC homes.
          </p>
          <p>
            3D Models: Khronos Group glTF Sample Assets &amp; Procedural Studio Craft · Photos: Unsplash
          </p>
        </div>
      </div>
    </footer>
  );
}
