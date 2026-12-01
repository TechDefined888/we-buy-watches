
const sectionFont = {
  fontFamily: "var(--font-nav, Arial), sans-serif",
};

const services = [
  {
    title: "Private Watch Consultations",
    text: "A personalised consultation to discuss your watch, its condition, history and selling expectations.",
  },
  {
    title: "Watch Selling Assistance",
    text: "Dedicated assistance throughout the process of preparing and arranging your watch for sale.",
  },
  {
    title: "Private Inspections",
    text: "Inspection appointments coordinated around your convenience, with participating watch professionals.",
  },
  {
    title: "Concierge Support",
    text: "A dedicated point of contact to guide you through enquiries, appointment arrangements and the selling process.",
  },
];

export default function TrustSection() {
  return (
    <section
      id="our-services"
      aria-labelledby="services-section-heading"
      className="
        relative isolate overflow-hidden
        bg-[#30104B] py-16
        text-[#F7F0E3]
        sm:py-20 lg:py-24
      "
      style={sectionFont}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Original section heading and content */}
        <div className="mx-auto max-w-3xl text-center">

          <p
            className="
              text-[10px] font-medium uppercase
              leading-5 tracking-[0.3em]
              text-[#C8A75E]
              sm:text-[11px]
            "
          >
            Our Services
          </p>

          <h2
            id="services-section-heading"
            style={sectionFont}
            className="
              mt-4 text-3xl font-normal
              leading-[1.15]
              tracking-[-0.035em]
              text-[#F7F0E3]
              sm:text-4xl lg:text-[44px]
            "
          >
            A Personal Approach to Selling Your Watch.
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-[580px]
              text-[13px] font-normal
              leading-[1.9]
              tracking-[0.01em]
              text-[#F7F0E3]/65
              sm:text-[14px]
            "
          >
            Private consultations, inspection arrangements and
            personalised support throughout your watch selling
            experience.
          </p>
        </div>

        {/* Premium individual service cards */}
        <div
          className="
            mt-12 grid
            grid-cols-1 items-stretch
            gap-5
            sm:grid-cols-2 sm:gap-6
            lg:grid-cols-4 lg:gap-5
          "
        >
          {services.map((service) => (
            <div
              key={service.title}
              className="
                group relative flex min-w-0
                flex-col overflow-hidden
                rounded-[22px]
                bg-[#401C59]
                px-7 py-9
                shadow-[0_8px_28px_rgba(12,3,23,0.15)]
                transition-[background-color,box-shadow,transform]
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]
                hover:-translate-y-2
                hover:bg-[#4A2463]
                hover:shadow-[0_22px_45px_rgba(10,2,20,0.30)]
                motion-reduce:transform-none
                motion-reduce:transition-none
                sm:min-h-[260px]
                lg:min-h-[300px]
              "
            >
              {/* Original service title */}
              <h3
                style={sectionFont}
                className="
                  m-0 text-[20px]
                  font-semibold
                  leading-[1.4]
                  tracking-[-0.025em]
                  text-[#FFFFFF]
                  sm:text-[21px]
                "
              >
                {service.title}
              </h3>

              {/* Original service description */}
              <p
                className="
                  mb-0 mt-5
                  text-[14px]
                  font-normal
                  leading-[1.9]
                  tracking-[0.005em]
                  text-[#F7F0E3]/85
                "
              >
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
