import React from "react";

const stats = [
  { value: "1500+", label: "Placements" },
  { value: "400+", label: "Companies" },
  { value: "1000+", label: "Publications" },
  { value: "80+", label: "Awards" },
];

export default function StatsStrip() {
  return (
    <section className="w-full bg-[#12539F]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`
              flex flex-col items-center justify-center
              px-6 py-8 text-center
              sm:py-10
              md:border-white/20
              ${index !== 3 ? "md:border-r" : ""}
              ${index === 1 ? "border-r border-white/20" : ""}
              ${index >= 2 ? "border-t border-white/20 md:border-t-0" : ""}
            `}
          >
            <span className="font-heading text-3xl text-white sm:text-4xl lg:text-5xl">
              {stat.value}
            </span>

            <span className="mt-2 text-sm font-medium tracking-wide text-white/80 sm:text-base">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}