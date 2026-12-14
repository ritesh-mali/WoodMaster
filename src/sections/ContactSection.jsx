import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Clock, ExternalLink, MapPin, Phone, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, CONTACTS } from '../data/contacts';
import { SERVICES } from '../data/services';
import MagneticButton from '../components/MagneticButton';

export default function ContactSection({ preselectedService }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      service: preselectedService || 'Modular Kitchen',
      message: '',
    },
  });

  useEffect(() => {
    if (preselectedService) {
      setValue('service', preselectedService);
    }
  }, [preselectedService, setValue]);

  const onSubmit = (data) => {
    toast.success(
      `Thank you, ${data.name}! Quote request for "${data.service}" received (Demo). Amaan Bhai or Wasim Saifi will reach out shortly.`,
      { duration: 5000 }
    );
    reset({ name: '', phone: '', service: data.service, message: '' });
  };

  return (
    <section id="contact" className="bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8532B]">
            Visit Our Ravet Showroom
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#2B1D16] sm:text-5xl">
            Get a Free <span className="text-[#B8532B] italic">Site Visit &amp; Quote</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#6F5E52]">
            Speak directly with our founders for wood samples, 3D layout ideas, and transparent project estimates across Ravet &amp; Pimpri-Chinchwad.
          </p>
        </div>

        {/* Two Dedicated Contact Cards: Amaan Bhai & Wasim Saifi */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {CONTACTS.map((c) => (
            <div
              key={c.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E8DCCB] bg-white p-6 shadow-[0_12px_32px_rgba(122,75,42,0.12)] sm:flex-row sm:items-center sm:p-7"
            >
              <div>
                <span className="inline-block rounded-full bg-[#FBE9DA] px-3 py-1 text-[11px] font-semibold text-[#B8532B]">
                  {c.badge}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#2B1D16]">{c.name}</h3>
                <p className="text-xs font-medium text-[#7A4B2A]">{c.role}</p>
                <p className="mt-1.5 text-xs text-[#6F5E52]">{c.specialty}</p>
                <p className="mt-2 text-lg font-bold tracking-wide text-[#2B1D16]">
                  {c.displayPhone}
                </p>
              </div>

              <div className="flex shrink-0 gap-2.5 sm:flex-col">
                <a
                  href={c.telHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#7A4B2A] bg-white px-5 py-3 text-xs font-semibold text-[#2B1D16] transition hover:bg-[#F3EADD]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B8532B]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={c.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:brightness-95"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Form + Google Map Split */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Quote Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-2xl border border-[#E8DCCB] bg-white p-6 shadow-[0_12px_34px_rgba(122,75,42,0.12)] sm:p-8 lg:col-span-6"
          >
            <h3 className="font-display text-2xl font-bold text-[#2B1D16]">
              Request Callback &amp; Estimate
            </h3>
            <p className="mt-1 text-xs text-[#6F5E52]">
              Demo inquiry form — instant preview confirmation via notification toast.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="quote-name" className="block text-xs font-semibold text-[#2B1D16]">
                  Full Name *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  placeholder="e.g., Rohan Deshmukh"
                  {...register('name', {
                    required: 'Please enter your name',
                    minLength: { value: 2, message: 'Name should be at least 2 characters' },
                  })}
                  className="mt-1.5 w-full rounded-xl border border-[#E8DCCB] bg-[#FAF6F0]/70 px-4 py-3 text-sm text-[#2B1D16] outline-none transition focus:border-[#B8532B] focus:bg-white"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[#B8532B]">{errors.name.message}</p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#2B1D16]">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    {...register('phone', {
                      required: 'Mobile number is required',
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: 'Enter a valid 10-digit Indian mobile number',
                      },
                    })}
                    className="mt-1.5 w-full rounded-xl border border-[#E8DCCB] bg-[#FAF6F0]/70 px-4 py-3 text-sm text-[#2B1D16] outline-none transition focus:border-[#B8532B] focus:bg-white"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#B8532B]">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-service" className="block text-xs font-semibold text-[#2B1D16]">
                    Service Required *
                  </label>
                  <select
                    id="quote-service"
                    {...register('service', { required: 'Please select a service' })}
                    className="mt-1.5 w-full rounded-xl border border-[#E8DCCB] bg-[#FAF6F0]/70 px-4 py-3 text-sm text-[#2B1D16] outline-none transition focus:border-[#B8532B] focus:bg-white"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Full 2/3 BHK Turnkey Package">Full 2/3 BHK Turnkey Package</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="quote-message" className="block text-xs font-semibold text-[#2B1D16]">
                  Project Details / Location
                </label>
                <textarea
                  id="quote-message"
                  rows={4}
                  placeholder="Share flat configuration (2/3 BHK), society in Ravet/Wakad, or preferred wood finish..."
                  {...register('message', {
                    required: 'Please share a brief note about your requirement',
                  })}
                  className="mt-1.5 w-full rounded-xl border border-[#E8DCCB] bg-[#FAF6F0]/70 px-4 py-3 text-sm text-[#2B1D16] outline-none transition focus:border-[#B8532B] focus:bg-white"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#B8532B]">{errors.message.message}</p>
                )}
              </div>

              <MagneticButton
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-brand-gradient py-4 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_10px_28px_rgba(184,83,43,0.28)]"
              >
                <Send className="h-4 w-4" />
                <span>Send Free Quote Request</span>
              </MagneticButton>
            </div>
          </form>

          {/* Map & Showroom Info */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white text-[#2B1D16] shadow-[0_12px_34px_rgba(122,75,42,0.12)] lg:col-span-6">
            <div className="h-72 w-full sm:h-80 lg:flex-1">
              <iframe
                title="WOOD MASTER FURNITURE — Mukai Chowk, Ravet Location Map"
                src={BUSINESS.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>

            <div className="space-y-4 border-t border-[#E8DCCB] bg-white p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B8532B]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4B2A]">
                    Showroom &amp; Workshop Address
                  </p>
                  <p className="mt-1 text-sm text-[#2B1D16]">{BUSINESS.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A24C]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4B2A]">
                    Working Hours
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#6F5E52]">
                    {BUSINESS.hours.map((h) => (
                      <span key={h.days}>
                        <strong className="text-[#2B1D16]">{h.days}:</strong> {h.time}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={BUSINESS.mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#B8532B] hover:underline"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
