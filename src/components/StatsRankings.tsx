import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from './Animations';
import { program } from '@/lib/program-data';

export default function StatsRankings() {
  return (
    <section className="bg-white py-14">
      <div className="container-content px-6 sm:px-10 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid grid-cols-2 gap-6 border-y border-edept-light-gray py-10 sm:grid-cols-4"
        >
          {program.stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center">
              <p className="font-heading text-4xl text-edept-dark sm:text-5xl">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-500">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-5"
        >
          {program.rankings.items.map((r) => (
            <motion.div key={r.label} variants={fadeUp} className="text-center">
              <p className="font-heading text-3xl text-edept-orange sm:text-4xl">{r.value}</p>
              <p className="mt-1 text-xs leading-snug text-slate-500">{r.label}</p>
            </motion.div>
          ))}
        </motion.div>
        <p className="mt-6 text-center text-xs text-slate-400">*As per {program.rankings.source}</p>
      </div>
    </section>
  );
}
