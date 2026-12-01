
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const sectionFont = {
  fontFamily: "var(--font-nav, Arial), sans-serif",
};

type ProcessStep = {
  title: string;
  text: string;
  image: string;
  alt: string;
  imagePosition: string;
};

const steps: ProcessStep[] = [
  {
    title: "Submit Your Watch",
    text: "Tell us about your timepiece and provide relevant photographs and details.",
    image: "/images/process/step-1.jpg",
    alt: "Luxury wristwatch",
    imagePosition: "center 60%",
  },
  {
    title: "Personal Consultation",
    text: "Our concierge reviews your enquiry and discusses your requirements.",
    image: "/images/process/step-2.jpg",
    alt: "Documents and fountain pen",
    imagePosition: "center 65%",
  },
  {
    title: "Inspection Arrangements",
    text: "We coordinate a suitable inspection appointment, either at participating premises or at an agreed location where available.",
    image: "/images/process/step-3.jpg",
    alt: "Luxury watch in presentation box",
    imagePosition: "center 65%",
  },
  {
    title: "Your Selling Opportunity",
    text: "The independent purchasing professional discusses the purchase offer and transaction directly with you.",
    image: "/images/process/step-4.jpg",
    alt: "Professional handshake",
    imagePosition: "center 65%",
  },
];

function Chevron({
  direction,
}: {
  direction: "left" | "right";
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path
        d={
          direction === "left"
            ? "m14 6-6 6 6 6"
            : "m10 6 6 6-6 6"
        }
      />
    </svg>
  );
}

const navigationClass = `
  flex h-11 w-11 shrink-0 items-center justify-center
  self-center rounded-full
  border border-[#C8A75E]/50
  bg-white text-[#30104B]
  transition-colors hover:bg-[#FAF6ED]
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-[#30104B]
  disabled:cursor-default disabled:opacity-35
  motion-reduce:transition-none
  sm:hidden
`;

export default function HowItWorksPreview() {
  const trackRef = useRef<HTMLDivElement>(null);

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const updateControls = () => {
      const maximum = Math.max(
        0,
        track.scrollWidth - track.clientWidth,
      );

      setAtStart(track.scrollLeft <= 2);
      setAtEnd(track.scrollLeft >= maximum - 2);
    };

    updateControls();

    track.addEventListener("scroll", updateControls, {
      passive: true,
    });

    const observer = new ResizeObserver(updateControls);
    observer.observe(track);

    return () => {
      track.removeEventListener("scroll", updateControls);
      observer.disconnect();
    };
  }, []);

  function scrollCards(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const first = track.children.item(0);
    const second = track.children.item(1);

    if (!first || !second) return;

    const step =
      second.getBoundingClientRect().left -
      first.getBoundingClientRect().left;

    if (step <= 0) return;

    const nextIndex =
      Math.round(track.scrollLeft / step) + direction;

    const maximum = Math.max(
      0,
      track.scrollWidth - track.clientWidth,
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollTo({
      left: Math.min(
        maximum,
        Math.max(0, nextIndex * step),
      ),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="
        relative isolate overflow-hidden bg-white
        py-16 sm:py-20 lg:py-24
      "
      style={sectionFont}
    >
      {/* Keep original decorative circles */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-36 top-36 h-72 w-72
          rounded-full border border-[#C8A75E]/15
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-32 bottom-16 h-80 w-80
          rounded-full border border-[#C8A75E]/15
        "
      />

      <div
        className="
          relative z-10 mx-auto min-w-0
          max-w-7xl px-5 sm:px-6 lg:px-8
        "
      >
        {/* Original heading and description */}
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="
              text-[10px] font-medium uppercase
              leading-5 tracking-[0.3em]
              text-[#9A7A3B] sm:text-[11px]
            "
          >
            How It Works
          </p>

          <h2
            id="how-it-works-heading"
            style={sectionFont}
            className="
              mt-4 text-3xl font-normal
              leading-[1.15] tracking-[-0.035em]
              text-[#211A26]
              sm:text-4xl lg:text-[44px]
            "
          >
            A Simple, Discreet Process
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-[580px]
              text-[13px] leading-[1.9]
              tracking-[0.01em]
              text-[#211A26]/70
              sm:text-[14px]
            "
          >
            Share your watch details and let our concierge guide you
            through a private consultation, inspection arrangements
            and your selling opportunity.
          </p>
        </div>

        {/* Cards section */}
        <div
          className="
            mx-auto mt-9 grid w-full max-w-[400px]
            grid-cols-[44px_minmax(0,_1fr)_44px]
            items-center gap-1
            sm:mt-12 sm:block sm:max-w-none
          "
        >
          {/* Previous step */}
          <button
            type="button"
            aria-label="Previous process step"
            aria-controls="how-it-works-cards"
            disabled={atStart}
            onClick={() => scrollCards(-1)}
            className={navigationClass}
          >
            <Chevron direction="left" />
          </button>

          {/* Process cards */}
          <div
            id="how-it-works-cards"
            ref={trackRef}
            role="region"
            aria-label="How it works steps"
            className="
              grid w-full min-w-0
              auto-cols-[100%] grid-flow-col grid-rows-1
              items-stretch gap-4
              overflow-x-auto overscroll-x-contain
              snap-x snap-mandatory scroll-smooth
              py-4
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
              sm:auto-cols-auto sm:grid-flow-row
              sm:grid-cols-2 sm:grid-rows-none
              sm:gap-6 sm:overflow-visible
              sm:overscroll-x-auto sm:snap-none
              sm:py-0 lg:grid-cols-4
              motion-reduce:scroll-auto
            "
          >
            {steps.map((step) => (
              <Link
                key={step.title}
                href="/how-it-works"
                aria-label={`Learn more about ${step.title}`}
                className="
                  group relative flex w-full min-w-0
                  snap-start flex-col self-stretch
                  rounded-[20px]
                  border border-[#E8DDCA]
                  bg-[#FAF6ED]
                  shadow-[0_8px_28px_rgba(73,48,20,0.08)]
                  transition-[box-shadow,border-color,transform]
                  duration-500 ease-out
                  hover:-translate-y-1
                  hover:border-[#C8A75E]/70
                  hover:shadow-[0_20px_45px_rgba(73,48,20,0.15)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#C8A75E]
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                  sm:w-auto sm:snap-align-none
                "
              >
                {/* Folder-style image reveal */}
                <div
                  className="
                    relative h-[220px] w-full shrink-0
                    overflow-hidden rounded-t-[19px]
                    bg-[#211A26]
                    transition-[height]
                    duration-700
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    sm:h-[190px]
                    sm:group-hover:h-[235px]
                    motion-reduce:transition-none
                  "
                >
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(min-width: 1280px) 286px, (min-width: 1024px) calc((100vw - 136px) / 4), (min-width: 640px) calc((100vw - 72px) / 2), (min-width: 440px) 304px, calc(100vw - 136px)"
                    className="
                      object-cover
                      transition-transform duration-700
                      ease-[cubic-bezier(0.22,1,0.36,1)]
                      group-hover:scale-[1.06]
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                    style={{
                      objectPosition: step.imagePosition,
                    }}
                  />

                  {/* Existing subtle image gradient */}
                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute inset-0
                    "
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(0,0,0,0.22), transparent 55%)",
                    }}
                  />

                  {/* Decorative folder cover:
                      slides away when card opens */}
                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute
                      inset-x-0 bottom-0 h-[27%]
                      bg-gradient-to-t
                      from-[#FAF6ED]/95
                      via-[#FAF6ED]/60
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

                {/* Folder document details */}
                <div
                  className="
                    relative flex flex-1 flex-col
                    rounded-b-[19px]
                    bg-[#FAF6ED]
                    px-5 pb-5 pt-5
                    sm:px-5 sm:pb-6 sm:pt-6
                    lg:px-6
                  "
                >
                  <h3
                    style={sectionFont}
                    className="
                      m-0 text-[17px] font-semibold
                      leading-[1.35]
                      tracking-[-0.025em]
                      text-[#30104B]
                      sm:text-[18px]
                      lg:text-[19px]
                    "
                  >
                    {step.title}
                  </h3>

                  <p
                    className="
                      mb-0 mt-3
                      text-[13px] font-normal
                      leading-[1.8]
                      text-[#39313C]
                      sm:text-[13px]
                      lg:text-[14px]
                    "
                  >
                    {step.text}
                  </p>

                  {/* Original arrow functionality */}
                  <div
                    className="
                      mt-auto flex justify-end
                      pt-5 sm:pt-6
                    "
                  >
                    <span
                      aria-hidden="true"
                      className="
                        flex h-8 w-8 shrink-0
                        items-center justify-center
                        rounded-full
                        border border-[#C8A75E]
                        bg-transparent
                        text-base text-[#9A7A3B]
                        transition-[background-color,color,transform]
                        duration-300
                        group-hover:translate-x-0.5
                        group-hover:bg-[#C8A75E]
                        group-hover:text-[#211A26]
                        motion-reduce:transform-none
                        motion-reduce:transition-none
                        sm:h-9 sm:w-9
                      "
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Next step */}
          <button
            type="button"
            aria-label="Next process step"
            aria-controls="how-it-works-cards"
            disabled={atEnd}
            onClick={() => scrollCards(1)}
            className={navigationClass}
          >
            <Chevron direction="right" />
          </button>
        </div>

        {/* Original CTA */}
        <div className="mt-7 flex justify-center sm:mt-12">
          <Link
            href="/how-it-works"
            className="
              group inline-flex min-h-12
              items-center justify-center gap-5
              rounded-[6px] border-0
              bg-[#30104B]! px-6 py-3
              text-[14px] font-normal normal-case
              tracking-normal text-white! no-underline!
              transition-colors duration-300
              hover:bg-[#421765]!
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#30104B]
              motion-reduce:transition-none
              sm:text-[15px]
            "
            style={{ fontFamily: "inherit" }}
          >
            Discover How It Works

            <span
              aria-hidden="true"
              className="
                text-xl leading-none
                transition-transform duration-300
                group-hover:translate-x-1
                motion-reduce:transform-none
                motion-reduce:transition-none
              "
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
