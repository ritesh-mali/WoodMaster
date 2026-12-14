import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import { TESTIMONIALS } from '../data/testimonials';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#F3EADD] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8532B]">
              Client Stories
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2B1D16] sm:text-5xl">
              Loved by <span className="text-[#B8532B] italic">300+ Families</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6F5E52]">
            Real stories from homeowners across Ravet, Mukai Chowk, Wakad, Punawale, and Pimpri-Chinchwad.
          </p>
        </div>

        <div className="mt-12">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4800, disableOnInteraction: true }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1140: { slidesPerView: 3 },
            }}
            className="!pb-12"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.id} className="h-auto">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E8DCCB] bg-white p-7 shadow-[0_12px_32px_rgba(122,75,42,0.12)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-[#D4A24C] text-[#D4A24C]"
                          />
                        ))}
                      </div>
                      <Quote className="h-6 w-6 text-[#C79A6B]/55" />
                    </div>
                    <p className="mt-4 text-justify text-sm leading-relaxed text-[#2B1D16]/85">
                      “{t.quote}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3.5 border-t border-[#E8DCCB] pt-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white shadow-sm">
                      {t.initials}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#2B1D16]">{t.name}</h3>
                      <p className="text-xs text-[#6F5E52]">{t.location}</p>
                      <p className="text-[11px] font-medium text-[#B8532B]">{t.project}</p>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
