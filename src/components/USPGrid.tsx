import { motion } from 'framer-motion';
import { PiggyBank, Award, Briefcase, CheckCircle2, Languages, Plane, LucideIcon } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from './Animations';
import { program } from '@/lib/program-data';

const iconMap: Record<string, LucideIcon> = {
  'piggy-bank': PiggyBank,
  award: Award,
  briefcase: Briefcase,
  'check-circle': CheckCircle2,
  languages: Languages,
  plane: Plane,
};

export default function USPGrid() {
  return (
    <section id="usps" className="section-padding bg-white">
      <div className="container-content">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-edept-orange">
            Why this program
          </p>
          <h2 className="mt-3 text-3xl text-edept-dark sm:text-4xl">
            Built for students who want the world, without the price tag
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {program.usps.map((usp) => {
            const Icon = iconMap[usp.icon] ?? CheckCircle2;
            return (
              <motion.div
                key={usp.title}
                variants={fadeUp}
                className="group rounded-2xl border border-edept-light-gray bg-white p-8 shadow-card transition-shadow hover:shadow-card-lg"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-edept-light-blue text-edept-dark transition-colors group-hover:bg-edept-orange group-hover:text-white">
                    <Icon aria-hidden="true" size={24} />
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900">
                    {usp.title}
                  </h3>
                </div>

                <p className="text-base leading-relaxed text-slate-600">
                  {usp.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
