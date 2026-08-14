import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from './Animations';
import { program } from '@/lib/program-data';
import indiaFlag from '@/assets/india-flag.png';
import usaFlag from '@/assets/usa-flag.png';

function TrackCard({
  flag,
  countryLabel,
  eyebrow,
  institution,
  subtitle,
  modules,
  accent,
  onApplyClick,
}: {
  flag: string;
  countryLabel: string;
  eyebrow: string;
  institution: string;
  subtitle: string;
  modules: readonly string[];
  accent: 'india' | 'usa';
  onApplyClick: () => void;
}) {
  const bgClass = accent === 'india' ? 'bg-flag-in' : 'bg-flag-us';
  const chipClass =
    accent === 'india'
      ? 'bg-flag-in-saffron/15 text-orange-800'
      : 'bg-flag-us-navy/10 text-[#0A3161]';
  const buttonClass =
    accent === 'india'
      ? 'bg-flag-in-saffron hover:bg-flag-in-saffron/90'
      : 'bg-flag-us-navy hover:bg-flag-us-navy/90';

  return (
    <motion.div
      variants={fadeUp}
      className={`relative overflow-hidden rounded-2xl border border-edept-light-gray bg-white p-8 shadow-card ${bgClass}`}
    >
      {/* <div className="flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-2.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${chipClass}`}
        >
          <img
            src={flag}
            alt=""
            aria-hidden="true"
            className="h-[18px] w-[18px] rounded-full object-cover ring-1 ring-black/5"
          />
          {countryLabel}
        </span>
        <GraduationCap className="text-slate-400" size={22} aria-hidden="true" />
      </div> */}

{/* Edited for the flags. Upar wala part is the older one, single pill without the flags*/ }

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img
            src={flag}
            alt=""
            aria-hidden="true"
            className="h-[22px] w-[22px] rounded-full object-cover ring-1 ring-white shadow-sm"
          />

          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-widest ${chipClass}`}
          >
            {countryLabel}
          </span>
        </div>

        <GraduationCap className="text-slate-400" size={22} aria-hidden="true" />
      </div>

      <span className="mt-5 block text-xs font-semibold uppercase tracking-widest text-slate-500">
        {eyebrow}
      </span>
      <h3 className="mt-2 text-xl">{institution}</h3>
      <p className="mt-1 text-base text-slate-500">{subtitle}</p>

      <ul className="mt-6 space-y-3">
  {modules.map((m, index) => (
    <li
      key={m}
      className={`flex items-center gap-2 text-base text-slate-600 ${
        index === modules.length - 1 ? "font-bold text-slate-900" : ""
      }`}
    >
      <span
        className={`mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full ${
          accent === "india"
            ? "bg-flag-in-saffron"
            : "bg-flag-us-navy"
        }`}
      />
      <span>{m}</span>
    </li>
  ))}
</ul>
    </motion.div>
  );
}

export default function CurriculumOverview({ onApplyClick }: { onApplyClick: () => void }) {
  return (
    <section id="curriculum" className="section-padding bg-edept-light-gray/40">
      <div className="container-content">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-edept-orange">
            Curriculum overview
          </p>
          <h2 className="mt-3 text-3xl text-edept-dark sm:text-4xl">Two tracks, one degree</h2>
          <p className="mt-4 text-lg text-slate-600">
            {program.structure[0].duration} at {program.curriculum.indiaTrack.institution}, followed by
            the on-campus phase at {program.curriculum.usaTrack.institution}.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          <TrackCard
            flag={indiaFlag}
            countryLabel="India"
            eyebrow={`India Track \u2014 ${program.structure[0].duration}`}
            institution={program.curriculum.indiaTrack.institution}
            subtitle={program.curriculum.indiaTrack.subtitle}
            modules={program.curriculum.indiaTrack.modules}
            accent="india"
            onApplyClick={onApplyClick}
          />
          <TrackCard
            flag={usaFlag}
            countryLabel="USA"
            eyebrow="USA Track"
            institution={program.curriculum.usaTrack.institution}
            subtitle={program.curriculum.usaTrack.subtitle}
            modules={program.curriculum.usaTrack.modules}
            accent="usa"
            onApplyClick={onApplyClick}
          />
        </motion.div>
        
    <button
  type="button"
  onClick={onApplyClick}
  className="
    mx-auto
    mt-8
    flex
    w-fit
    items-center
    gap-2
    rounded-full
    px-6
    py-3
    text-md
    font-semibold
    text-white
    bg-edept-dark
    shadow-card
    transition-transform
    hover:scale-[1.02]
  "
>
  Get program details
  <ArrowRight size={16} aria-hidden="true" />
</button>
      </div>
    </section>
  );
}
