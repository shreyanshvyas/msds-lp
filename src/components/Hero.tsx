import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, fadeIn } from './Animations';
import { program } from '@/lib/program-data';
import iitc from "@/assets/iitc-logo.png"
import mu from "@/assets/mu-logo.png"

export default function Hero({ onApplyClick }: { onApplyClick: () => void }) {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-end overflow-hidden bg-slate-900">
      {/* Placeholder hero image — TODO: replace with brochure campus/student photography. */}
      <img
        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2400&auto=format&fit=crop"
        alt="TODO-REPLACE-hero-campus-students-collaborating.jpg — placeholder photo of students collaborating, to be swapped with brochure/campus photography"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="container-content relative z-10 px-6 pb-16 pt-40 sm:px-10 sm:pb-24 lg:px-16"
      >
        <motion.div variants={fadeIn} className="mb-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white ring-1 ring-white/25 backdrop-blur">
            edept &times; Mahindra University &times; Illinois Tech
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="max-w-4xl text-balance text-4xl leading-[1.05] text-white sm:text-6xl lg:text-7xl"
        >
          {program.name}
          <span className="mt-2 block text-edept-orange">Start in India. Graduate from Chicago, USA.</span>
        </motion.h1>

        <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-balance text-lg text-white/85 sm:text-xl">
          {program.structure[0].duration} at Mahindra University, then on to Illinois Institute of
          Technology, Chicago. No GRE required, with guided visa support and STEM OPT eligibility.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onApplyClick}
            className="rounded-full bg-edept-orange px-8 py-4 text-base font-semibold text-white shadow-card-lg transition-transform hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            Request a Callback
          </button>
          <a
            href="#outcomes"
            className="rounded-full border border-white/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            See Graduate Outcomes
          </a>
        </motion.div>

        <motion.div
          variants={fadeIn}
          className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/15 pt-8 text-white/70"
        >
          <p className="text-xs uppercase tracking-[0.2em]">In collaboration with</p>
          <img src={iitc} alt="edept logo" className="h-12"></img>
          <img src={mu} alt="edept logo" className="h-12"></img>
        </motion.div>
      </motion.div>
    </section>
  );
}
