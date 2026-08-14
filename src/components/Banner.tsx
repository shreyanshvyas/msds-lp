const Banner = () => {
  return (
    <section className="w-full bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div
          className="
            relative overflow-hidden
            rounded-2xl
            bg-[#12539F]
            px-6 py-7
            sm:px-10 sm:py-8
            lg:px-12 lg:py-9
          "
        >
          {/* Subtle accent */}
          <div className="absolute right-0 top-0 h-full w-1 bg-[#F5A623]" />

          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">

            {/* Main Savings */}
            <div className="flex items-center gap-5 sm:gap-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/65 sm:text-sm">
                  You Save
                </p>

                <div className="mt-1 flex items-baseline gap-2">
                  <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                    $30,600
                  </h2>

                  <span className="rounded-full bg-[#FFD166] px-2.5 py-1 text-xs font-bold text-[#12539F] sm:text-sm">
                    ≈30% less
                  </span>
                </div>

                <p className="mt-2 text-sm text-white/70 sm:text-base">
                  all-in with living cost
                </p>
              </div>
            </div>

            {/* Cost Comparison */}
            <div className="flex items-center gap-5 sm:gap-8 md:border-l md:border-white/15 md:pl-8 lg:pl-12">

              <div>
                <p className="text-xs text-white/50 sm:text-sm">
                  18-20 months in Chicago
                </p>

                <p className="mt-1 text-xl font-bold text-white/80 line-through sm:text-2xl">
                  $109,000
                </p>
              </div>

              <div className="text-xl text-white/30">
                →
              </div>

              <div>
                <p className="text-xs font-medium text-white/50 sm:text-sm">
                  6 months in India + <br /> 12 months in Chicago
                </p>

                <p className="mt-1 text-xl font-extrabold text-[#FFD166] sm:text-2xl">
                  ≈$78,500
                </p>
              </div>

            </div>
          </div>

          {/* Tiny breakdown */}
          <div className="relative mt-6 border-t border-white/10 pt-4">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/50 sm:text-sm">
            <span>
                <strong className="text-white/70">Tution Fee →</strong>
              </span>
              <span>
                Traditional M.A.S <strong className="text-white/70 line-through">≈$63,525</strong>
              </span>

              <span>
                1+1 Global Pathway <strong className="text-white/70">≈$49,350</strong>
              </span>

              <span>
                Savings on Tuition Fee <strong className="text-[#FFD166]">≈$14,175</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;