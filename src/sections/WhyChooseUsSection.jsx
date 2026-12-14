import { motion } from 'framer-motion';
import { Award, Clock, IndianRupee, PenTool, ShieldCheck, Trees } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const PILLARS = [
  {
    title: 'Kiln-Seasoned Premium Wood',
    desc: 'Only genuine Burma teak, Indian sheesham, and certified BWR 710 marine plywood—never hollow particle board.',
    icon: Trees,
  },
  {
    title: '100% Custom-Fit Designs',
    desc: 'Every wardrobe, modular kitchen, and sofa is built to the exact millimeter of your Pune apartment layout.',
    icon: PenTool,
  },
  {
    title: 'Guaranteed On-Time Delivery',
    desc: 'Committed handover calendar tracked week-by-week so your family moves in right on your auspicious date.',
    icon: Clock,
  },
  {
    title: 'Direct Workshop Pricing',
    desc: 'No middlemen or inflated showroom markups—honest itemized quotes direct from our BRT Road studio.',
    icon: IndianRupee,
  },
  {
    title: 'Up to 10-Year Warranty & Care',
    desc: 'Dedicated local service team in Ravet for hinge tuning, polish touch-ups, and long-term after-sales peace of mind.',
    icon: ShieldCheck,
  },
  {
    title: 'All-in-One Turnkey Team',
    desc: 'Carpentry, POP false ceiling, painting, electrical, and civil tiling coordinated seamlessly by one team.',
    icon: Award,
  },
];

export default function WhyChooseUsSection() {
  const reduced = useReducedMotion();

  return (
    <section id="why-us" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8532B]">
            The Wood Master Promise
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#2B1D16] sm:text-5xl">
            Why Pune Families Trust <span className="text-[#B8532B] italic">Our Craft</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={reduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                className="group flex flex-col items-center rounded-2xl border border-[#E8DCCB] bg-white p-7 text-center shadow-[0_12px_32px_rgba(122,75,42,0.12)] transition hover:-translate-y-1 hover:border-[#C79A6B]"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8DCCB] bg-[#FAF6F0] text-[#B8532B] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#2B1D16]">
                  {item.title}
                </h3>
                <p className="mt-2 text-justify text-sm leading-relaxed text-[#6F5E52] [text-align-last:center]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
