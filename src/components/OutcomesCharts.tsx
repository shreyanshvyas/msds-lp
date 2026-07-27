import { useMemo, useState } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  type ChartData,
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './Animations';
import type { IitOutcomesData } from '@/lib/iit-outcomes';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const BRAND_PALETTE = ['#12539F', '#EDA130', '#C5DAF1', '#B80F0A', '#0B3A73', '#F5C77E'];

type MetricKey = 'employment' | 'salary' | 'employers' | 'countries';

const metricLabels: Record<MetricKey, string> = {
  employment: 'Employment Status',
  salary: 'Starting Salary',
  employers: 'Top Employers',
  countries: 'Placements by Country',
};

const currencyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export default function OutcomesCharts({ data }: { data: IitOutcomesData }) {
  const [metric, setMetric] = useState<MetricKey>('employment');

  const employmentChart: ChartData<'doughnut'> = useMemo(
    () => ({
      labels: data.employment.map((e) => e.status),
      datasets: [
        {
          label: 'Share of graduates (%)',
          data: data.employment.map((e) => e.percent),
          backgroundColor: BRAND_PALETTE,
          borderWidth: 0,
          radius: '96%',
          cutout: '58%',
        },
      ],
    }),
    [data.employment],
  );

  // Only include countries with a meaningful share so the chart stays readable;
  // real long-tail entries (each < 0.3%) are summarized in the "Other" note below the chart.
  const significantCountries = useMemo(
    () => data.placementsByCountry.filter((c) => c.percent >= 0.2),
    [data.placementsByCountry],
  );

  const countriesChart: ChartData<'bar'> = useMemo(
    () => ({
      labels: significantCountries.map((c) => c.country),
      datasets: [
        {
          label: 'Share of graduates (%)',
          data: significantCountries.map((c) => c.percent),
          backgroundColor: BRAND_PALETTE[2],
          borderRadius: 8,
          maxBarThickness: 56,
        },
      ],
    }),
    [significantCountries],
  );

  // const commonOptions = {
  //   responsive: true,
  //   maintainAspectRatio: false,
  //   plugins: {
  //     legend: {
  //       position: 'bottom' as const,
  //       labels: { usePointStyle: true, boxWidth: 8 },
  //     },
  //     tooltip: {
  //       backgroundColor: '#12539F',
  //       padding: 10,
  //       cornerRadius: 8,
  //     },
  //   },
  // };

  /* Updated Commonoptions part for spacing using chart. */
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 8,
        bottom: 40,
      },
    },
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          usePointStyle: true,
          boxWidth: 10,
          padding: 35,
        },
      },
      tooltip: {
        backgroundColor: '#12539F',
        padding: 10,
        cornerRadius: 8,
      },
    },
  };

  const verticalBarOptions = {
    ...commonOptions,
    scales: {
      y: { beginAtZero: true, grid: { color: '#E5E7EB' } },
      x: { grid: { display: false } },
    },
    plugins: { ...commonOptions.plugins, legend: { display: false } },
  };

  return (
    <section id="outcomes" className="px-6 pt-16 pb-10 sm:px-10 sm:pt-24 sm:pb-14 lg:px-16">
      <div className="container-content">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-edept-orange">
            Graduate outcomes
          </p>
          <h2 className="mt-3 text-3xl text-edept-dark sm:text-4xl">
            Where Illinois Tech graduates land
          </h2>
          <p className="mt-4 text-slate-600">
            {data.classYear} &middot; Advanced-degree (Graduate College) outcomes, Illinois Tech Career
            Services.{' '}
            <a
              href={data.sourceUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-edept-dark underline underline-offset-2"
            >
              View the original dataset
            </a>
            .
          </p>
          {data.sourceNote && <p className="mt-2 text-xs text-slate-400">{data.sourceNote}</p>}
        </motion.div>

        <div
          className="mx-auto mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Outcome metric"
        >
          {(Object.keys(metricLabels) as MetricKey[]).map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={metric === key}
              onClick={() => setMetric(key)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${metric === key
                ? 'bg-edept-dark text-white shadow-card'
                : 'bg-edept-light-gray text-slate-600 hover:bg-edept-light-blue/60'
                }`}
            >
              {metricLabels[key]}
            </button>
          ))}
        </div>

        <motion.div
          key={metric}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto mt-10 max-w-3xl rounded-3xl border border-edept-light-gray p-6 shadow-card sm:p-10"
        >
          {metric === 'employment' && (
            <div className="h-[460px] sm:h-[520px]">
              <Doughnut data={employmentChart} options={commonOptions} />
            </div>
          )}

          {metric === 'salary' &&
            (data.salarySummary ? (
              <div className="grid grid-cols-1 gap-6 py-6 text-center sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                    Median starting salary
                  </p>
                  <p className="mt-3 font-heading text-5xl text-edept-dark">
                    {currencyFmt.format(data.salarySummary.median)}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                    Mean starting salary
                  </p>
                  <p className="mt-3 font-heading text-5xl text-edept-orange">
                    {currencyFmt.format(data.salarySummary.mean)}
                  </p>
                </div>
                <p className="col-span-full text-xs text-slate-400">{data.salarySummary.note}</p>
              </div>
            ) : (
              <p className="py-16 text-center text-sm text-slate-500">
                Salary data not available.
              </p>
            ))}

          {metric === 'employers' && (
            <div>
              <ol className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                {data.topEmployers.map((employer, idx) => (
                  <li
                    key={employer}
                    className="flex items-center gap-3 border-b border-edept-light-gray py-2 text-base text-slate-700"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-edept-light-blue text-xs font-bold text-edept-dark">
                      {idx + 1}
                    </span>
                    {employer}
                  </li>
                ))}
              </ol>
              {data.topEmployersNote && (
                <p className="mt-4 text-xs text-slate-400">{data.topEmployersNote}</p>
              )}
            </div>
          )}

          {metric === 'countries' && (
            <div>
              <div className="h-[340px] sm:h-[380px]">
                <Bar data={countriesChart} options={verticalBarOptions} />
              </div>
              <p className="mt-4 text-xs text-slate-400">
                Countries below 0.2% share are grouped as &ldquo;Other&rdquo; in the source data
                and omitted from this chart for readability.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
