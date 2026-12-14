import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Clock, Phone, ShieldCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SERVICES } from '../data/services';
import { CONTACTS } from '../data/contacts';

export default function ServiceDetailPage({ onSelectService }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const [selectedImg, setSelectedImg] = useState(null);
  const gallery = service.gallery?.length ? service.gallery : [service.image];
  const activeImg = selectedImg && gallery.includes(selectedImg) ? selectedImg : service.image;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [service.slug]);

  const handleRequestQuote = () => {
    onSelectService?.(service.title);
    navigate('/');
    setTimeout(() => {
      const el = document.querySelector('#contact');
      if (el && window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -72, duration: 1 });
      } else if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 140);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-[#FAF6F0] pt-28 pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7A4B2A] hover:text-[#B8532B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Studio Home</span>
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-[0_18px_46px_rgba(122,75,42,0.14)]">
              <img src={activeImg} alt={service.title} className="h-full w-full object-cover" />
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSelectedImg(src)}
                    className={`aspect-video overflow-hidden rounded-xl border-2 transition ${
                      activeImg === src ? 'border-[#B8532B]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt={`${service.title} ${i + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#FBE9DA] px-3.5 py-1 text-xs font-semibold text-[#B8532B]">
              {service.badge} · {service.priceRange}
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold text-[#2B1D16]">
              {service.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#6F5E52]">{service.fullDesc}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-[#E8DCCB] bg-white p-4 text-xs shadow-sm">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#D4A24C]" />
                <div>
                  <p className="text-[#6F5E52]">Timeline</p>
                  <p className="font-bold text-[#2B1D16]">{service.timeline}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#B8532B]" />
                <div>
                  <p className="text-[#6F5E52]">Warranty</p>
                  <p className="font-bold text-[#2B1D16]">{service.warranty}</p>
                </div>
              </div>
            </div>

            <h2 className="mt-7 font-display text-xl font-bold text-[#2B1D16]">
              Craft Specifications
            </h2>
            <ul className="mt-3 space-y-2.5">
              {service.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[#2B1D16]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8532B]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleRequestQuote}
                className="rounded-full bg-brand-gradient px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md"
              >
                Book Free Measurement
              </button>
              <a
                href={`${CONTACTS[0].whatsappHref}%20Enquiry%20for%20${encodeURIComponent(service.title)}.`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-xs font-semibold text-white"
              >
                <FaWhatsapp className="h-4 w-4" />
                <span>WhatsApp Amaan Bhai</span>
              </a>
              <a
                href={CONTACTS[1].telHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#7A4B2A] bg-white px-5 py-3.5 text-xs font-semibold text-[#2B1D16]"
              >
                <Phone className="h-3.5 w-3.5 text-[#B8532B]" />
                <span>Call {CONTACTS[1].name}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
