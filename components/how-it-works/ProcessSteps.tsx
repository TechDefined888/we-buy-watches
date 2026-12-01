
import Image from "next/image";

const sectionFont = {
  fontFamily: "var(--font-nav, Arial), sans-serif",
};

const steps = [
  {
    id: "watch-details",
    title: "Submit Your Watch",
    description:
      "Tell us about your timepiece and provide relevant photographs and details.",
    detail:
      "Include the brand, model, condition and any available box, papers or service history. Keep identification documents and unrelated personal information out of photographs.",
    image: "/images/process/step-1.jpg",
    alt: "Luxury wristwatch",
    imagePosition: "center 60%",
  },
  {
    id: "personal-consultation",
    title: "Personal Consultation",
    description:
      "Our concierge reviews your enquiry and discusses your requirements.",
    detail:
      "We discuss your watch, its history and your selling expectations. Your enquiry details are shared with participating watch professionals only with your consent.",
    image: "/images/process/step-2.jpg",
    alt: "Documents and fountain pen",
    imagePosition: "center 65%",
  },
  {
    id: "inspection-arrangements",
    title: "Inspection Arrangements",
    description:
      "We coordinate a suitable inspection appointment, either at participating premises or at an agreed location where available.",
    detail:
      "Inspection arrangements depend on availability and suitability. Submitting an enquiry does not guarantee a valuation, offer or purchase.",
    image: "/images/process/step-3.jpg",
    alt: "Luxury watch in a presentation box",
    imagePosition: "center 65%",
  },
  {
    id: "your-selling-opportunity",
    title: "Your Selling Opportunity",
    description:
      "The independent purchasing professional discusses the purchase offer and transaction directly with you.",
    detail:
      "You are under no obligation to accept an offer. Payment and purchase arrangements are agreed directly with the buyer. We Buy Watches does not purchase or take possession of your watch.",
    image: "/images/process/step-4.jpg",
    alt: "Professional handshake",
    imagePosition: "center 65%",
  },
];

export default function ProcessSteps() {
  return (
    <section
      aria-labelledby="process-steps-heading"
      className="bg-[#F7F0E3] px-5 py-14 sm:px-6 sm:py-20"
      style={sectionFont}
    >
      <div className="mx-auto max-w-7xl">
        {/* Original section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="m-0 text-[10px] font-semibold uppercase leading-5 tracking-[0.28em] text-[#795C27] sm:text-xs">
            Your Private Concierge Experience
          </p>

          <h2
            id="process-steps-heading"
            className="
              mb-0 mt-4 text-2xl font-normal
              leading-tight tracking-[-0.025em]
              text-[#211A26]
              sm:text-3xl lg:text-[38px]
            "
            style={{ fontFamily: "inherit" }}
          >
            Four Steps. An Informed Decision.
          </h2>

          <p className="mb-0 mt-5 text-sm leading-7 text-[#211A26]/75">
            Share your watch details and let our concierge guide you
            through a private consultation, inspection arrangements
            and your selling opportunity.
          </p>
        </div>

        {/* Premium folder-style process cards */}
        <ol
          role="list"
          className="
            m-0 mt-10 grid list-none
            grid-cols-1 items-stretch gap-6 p-0
            sm:grid-cols-2
            lg:mt-12 lg:grid-cols-4
            lg:gap-5
          "
        >
          {steps.map((step) => (
            <li
              key={step.id}
              className="
                group relative flex min-w-0 flex-col
                rounded-[22px]
                border border-[#E8DDCA]
                bg-white
                shadow-[0_8px_28px_rgba(33,26,38,0.07)]
                transition-[border-color,box-shadow,transform]
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]
                hover:-translate-y-1
                hover:border-[#C8A75E]/70
                hover:shadow-[0_20px_45px_rgba(33,26,38,0.14)]
                motion-reduce:transform-none
                motion-reduce:transition-none
                sm:rounded-[24px]
              "
            >
              {/* Folder-style image reveal */}
              <div
                className="
                  relative h-[220px] w-full shrink-0
                  overflow-hidden
                  rounded-t-[21px]
                  bg-[#211A26]
                  transition-[height]
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  sm:h-[195px]
                  sm:group-hover:h-[235px]
                  lg:h-[185px]
                  lg:group-hover:h-[225px]
                  motion-reduce:transition-none
                "
              >
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 1328px) 305px, (min-width: 1024px) calc((100vw - 108px) / 4), (min-width: 640px) calc((100vw - 68px) / 2), calc(100vw - 40px)"
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    group-hover:scale-[1.06]
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                  "
                  style={{
                    objectPosition: step.imagePosition,
                  }}
                />

                {/* Original subtle image gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0,0,0,0.22), transparent 55%)",
                  }}
                />

                {/* Animated folder-cover reveal */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    inset-x-0 bottom-0 h-[27%]
                    bg-gradient-to-t
                    from-white/95
                    via-white/60
                    to-transparent
                    transition-[opacity,transform]
                    duration-700
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    group-hover:translate-y-full
                    group-hover:opacity-0
                    motion-reduce:transition-none
                  "
                />
              </div>

              {/* Card content */}
              <div
                className="
                  relative flex flex-1 flex-col
                  rounded-b-[21px]
                  bg-white
                  px-5 pb-6 pt-6
                  sm:px-5
                  lg:px-6
                "
              >
                <h3
                  className="
                    m-0 text-[18px] font-semibold
                    leading-[1.4]
                    tracking-[-0.02em]
                    text-[#30104B]
                    lg:min-h-14
                    lg:text-[19px]
                  "
                  style={{ fontFamily: "inherit" }}
                >
                  {step.title}
                </h3>

                <p
                  className="
                    mb-0 mt-4
                    text-[13px] font-normal
                    leading-[1.8]
                    text-[#39313C]
                    lg:text-[14px]
                  "
                >
                  {step.description}
                </p>

                {/* Original supporting details, improved readability */}
                <div className="mt-auto pt-6">
                  <p
                    className="
                      m-0 text-[13px]
                      font-normal
                      leading-[1.85]
                      text-[#65513D]
                    "
                  >
                    {step.detail}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
