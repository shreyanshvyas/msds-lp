const Banner = () => {
  return (
    <section className="w-full bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          className="
            relative overflow-hidden
            rounded-[24px]
            bg-[#12539F]
            px-5 py-6
            sm:px-8 sm:py-8
            lg:px-10 lg:py-9
            shadow-[0_18px_50px_rgba(18,83,159,0.16)]
          "
        >
          {/* Decorative elements */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-white/[0.03]" />

          {/* Accent */}
          <div className="absolute right-0 top-0 h-full w-1 bg-[#F5A623]" />

          {/* =====================================================
              SUPPORT INFORMATION
          ====================================================== */}
          <div className="relative grid grid-cols-1 divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">

            {/* LOAN SUPPORT */}
            <div className="pb-6 md:pb-0 md:pr-10">
              <div className="flex items-start gap-4">

                {/* Icon */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/10">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 10L12 4L21 10"
                      stroke="white"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5 10V19M9 10V19M15 10V19M19 10V19"
                      stroke="white"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                    <path
                      d="M3 19H21"
                      stroke="white"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      Loan Support
                    </h3>

                    <span className="rounded-full bg-[#FFD166]/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#FFD166]">
                      Available
                    </span>
                  </div>

                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75 sm:text-[15px]">
                    Loan assistance and financial guidance through WeMakeScholars
                    <span className="text-white/40"> · </span>
                    Credila Financial Services Limited
                  </p>
                </div>

              </div>
            </div>

            {/* STUDENT ASSISTANCE */}
            <div className="pt-6 md:pl-10 md:pt-0">
              <div className="flex items-start gap-4">

                {/* Icon */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/10">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 5.5C4 4.67 4.67 4 5.5 4H18.5C19.33 4 20 4.67 20 5.5V18.5C20 19.33 19.33 20 18.5 20H5.5C4.67 20 4 19.33 4 18.5V5.5Z"
                      stroke="white"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M8 8H16M8 12H16M8 16H13"
                      stroke="white"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      Student Assistance
                    </h3>

                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/70">
                      Support
                    </span>
                  </div>

                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75 sm:text-[15px]">
                    Guidance across admissions, visas, pre-departure, housing,
                    meals, and immunization.
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* =====================================================
              DIVIDER
          ====================================================== */}
          <div className="relative my-7 border-t border-white/10 sm:my-8" />

          {/* =====================================================
              SAVINGS + COST COMPARISON
          ====================================================== */}
          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">

            {/* MAIN SAVINGS */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50 sm:text-xs">
                You Save
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                  $30,600
                </h2>

                <span className="rounded-full bg-[#FFD166] px-3 py-1.5 text-xs font-bold text-[#12539F] sm:text-sm">
                  ≈30% less
                </span>
              </div>

              <p className="mt-2 text-sm text-white/60 sm:text-base">
               ~₹29Lakhs • all-in with living cost
              </p>
            </div>

            {/* VERTICAL DIVIDER */}
            <div className="hidden h-20 w-px bg-white/10 lg:block" />

            {/* COST COMPARISON */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">

              {/* OLD COST */}
              <div>
                <p className="text-xs text-white/45 sm:text-sm">
                  18–20 months in Chicago
                </p>

                <p className="mt-1 text-xl font-bold text-white/70 line-through sm:text-2xl">
                  $109,000
                </p>
              </div>

              {/* ARROW */}
              <div className="hidden text-xl text-white/30 sm:block">
                →
              </div>

              {/* NEW COST */}
              <div>
                <p className="text-xs font-medium leading-relaxed text-white/45 sm:text-sm">
                  6 months in India +<br />
                  12 months in Chicago
                </p>

                <p className="mt-1 text-xl font-extrabold text-[#FFD166] sm:text-2xl">
                  ≈$78,500
                </p>
              </div>

            </div>
          </div>

          {/* =====================================================
              TUITION BREAKDOWN
          ====================================================== */}
          <div className="relative mt-7 border-t border-white/10 pt-5">

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-3">

              {/* LABEL */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  Tuition Fee
                </span>

                <span className="text-white/25">
                  →
                </span>
              </div>

              {/* TRADITIONAL */}
              <div className="text-xs text-white/45 sm:text-sm">
                Traditional M.A.S{" "}
                <strong className="ml-1 font-semibold text-white/70 line-through">
                  ≈$63,525
                </strong>
              </div>

              {/* PATHWAY */}
              <div className="text-xs text-white/45 sm:text-sm">
                1+1 Global Pathway{" "}
                <strong className="ml-1 font-semibold text-white/80">
                  ≈$49,350
                </strong>
              </div>

              {/* SAVINGS */}
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="text-white/45">
                  Savings on Tuition Fee
                </span>

                <strong className="font-bold text-[#FFD166]">
                  ≈$14,175
                </strong>
              </div>

            </div>
          </div>

          {/* =====================================================
              BOTTOM MICRO MESSAGE
          ====================================================== */}
          <div className="relative mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/35">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFD166]" />
            Financial planning & student support throughout your journey
          </div>

        </div>
      </div>
    </section>
  );
};

export default Banner;