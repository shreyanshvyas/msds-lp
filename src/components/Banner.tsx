"use client";

const Banner = () => {
  return (
    <section className="w-full bg-white py-12 sm:py-16 ">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* =====================================================
      HEADING
  ====================================================== */}
        <h2 className="mt-3 text-center text-3xl font-semibold leading-tight text-edept-dark sm:text-4xl">
          Tuition & Estimated Costs
        </h2>

        {/* =====================================================
      COST COMPARISON
  ====================================================== */}
        <div className="mt-10">

          <div className="w-full bg-white py-4">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">

              {/* Comparison Cards */}
              <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-20">

                {/* VS Badge */}
                <div
                  className="
          absolute left-1/2 top-1/2 z-10
          hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2
          items-center justify-center
          rounded-full border border-gray-200
          bg-white
          text-xs font-medium uppercase tracking-widest text-gray-400
          md:flex
        "
                >
                  VS
                </div>

                {/* Traditional / Full Program */}
                <div
                  className="
          rounded-2xl border border-gray-200
          bg-white
          px-7 py-8
          sm:px-10 sm:py-10
        "
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">
                    Full Program
                  </p>

                  <h3 className="mt-3 font-serif text-2xl tracking-tight text-gray-900">
                    Illinois Tech Only
                  </h3>

                  <div className="mt-8 space-y-5">
                    <div className="flex items-center justify-between gap-6">
                      <span className="text-base text-gray-600">
                        Tuition
                      </span>

                      <span className="font-mono text-base font-medium text-gray-900">
                        $63,525
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-6">
                      <span className="text-base text-gray-600">
                        Duration
                      </span>

                      <span className="text-right font-mono text-base font-medium text-gray-900">
                        18–20 months in Chicago
                      </span>
                    </div>
                  </div>

                  <div className="mt-10 border-t border-gray-200 pt-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">
                      Total Cost of Attendance
                    </p>

                    <p className="mt-2 font-serif text-4xl tracking-tight text-gray-900 sm:text-5xl">
                      $109,000
                    </p>
                  </div>
                </div>

                {/* 1+1 Pathway */}
                <div
                  className="
          relative rounded-2xl
          border border-[#12539F]
          bg-[#F3F8FD]
          px-7 py-8
          sm:px-10 sm:py-10
        "
                >
                  {/* Savings Badge */}
                  <div
                    className="
            absolute -right-1 -top-4
            rounded-full
            bg-[#F5A623]
            px-5 py-2
            font-mono text-[11px]
            font-medium uppercase
            tracking-[0.15em]
            text-[#111827]
            shadow-[0_6px_18px_rgba(0,0,0,0.12)]
            sm:-right-1
          "
                  >
                    Save $30,600
                  </div>

                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#12539F]">
                    1+1 Pathway
                  </p>

                  <h3 className="mt-3 font-serif text-2xl tracking-tight text-gray-900">
                    India + Chicago
                  </h3>

                  <div className="mt-8 space-y-5">
                    <div className="flex items-center justify-between gap-6">
                      <span className="text-base text-gray-600">
                        Tuition
                      </span>

                      <span className="font-mono text-base font-medium text-gray-900">
                        $49,350
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-6">
                      <span className="text-base text-gray-600">
                        Duration
                      </span>

                      <span className="text-right font-mono text-base font-medium text-gray-900">
                        6 months in India + 12 months in Chicago
                      </span>
                    </div>
                  </div>

                  <div className="mt-10 border-t border-[#B8CEE5] pt-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#12539F]">
                      Total Cost of Attendance
                    </p>

                    <p className="mt-2 font-serif text-4xl tracking-tight text-gray-900 sm:text-5xl">
                      ≈$78,500
                    </p>
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <p className="mt-8 text-center text-sm leading-relaxed text-gray-500">
                Total Cost of Attendance includes tuition, housing, food, fees, and
                other standard living expenses at current Illinois Tech rates.
                Savings ≈ ₹29 Lakh.
              </p>

            </div>
          </div>

          {/* =====================================================
        TOTAL SAVINGS
    ====================================================== */}
          <div className="mt-10 text-center sm:mt-12">

            <p className="text-sm font-medium text-[#64748B]">
              Total Savings
            </p>

            <p
              className="
          mt-1
          text-5xl
          font-medium
          leading-none
          tracking-[-0.04em]
          text-[#12539F]
          sm:text-6xl
          md:text-7xl
        "
            >
              ~$30,600
            </p>

            <p className="mt-4 text-sm text-[#64748B] sm:text-[15px]">
              ≈ ₹29 Lakh · up to 30% all-in with living costs
            </p>

          </div>

          {/* =====================================================
        DIVIDER
    ====================================================== */}
          <div className="mx-auto mt-10 h-[1px] max-w-5xl bg-[#D9DEE5] sm:mt-12" />

          {/* =====================================================
        LOAN SUPPORT
    ====================================================== */}
          <div className="mt-8 text-center sm:mt-9">

            <h3
              className="
          font-serif
          text-2xl
          font-semibold
          tracking-tight
          text-[#475569]
          sm:text-3xl
        "
            >
              Loan Support
            </h3>

            <p className="mt-2 text-sm text-[#64748B] sm:text-[15px]">
              Loan assistance and financial guidance through our lending partners.
            </p>

            {/* LOGOS */}
            <div className="mt-8 flex items-center justify-center gap-8 sm:gap-12">

              {/* WeMakeScholars */}
              <div className="flex h-12 items-center justify-center">
                <img
                  src="/images/l1.png"
                  alt="WeMakeScholars"
                  className="max-h-12 w-auto object-contain"
                />
              </div>

              {/* Credila */}
              <div className="flex h-12 items-center justify-center">
                <img
                  src="/images/l2.png"
                  alt="Credila"
                  className="max-h-10 w-auto object-contain"
                />
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Banner;