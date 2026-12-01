
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const sectionFont = {
  fontFamily: "var(--font-nav, Arial), sans-serif",
};

const photoFolder = "/images/watches/featured";

const photoSizes =
  "(min-width: 1280px) 296px, " +
  "(min-width: 640px) calc((100vw - 96px) / 4), " +
  "calc((100vw - 52px) / 2)";

const brands = [
  {
    name: "Rolex",
    href: "/sell-rolex",
    photo: "rolex.png",
    alt: "Rolex wristwatch",
  },
  {
    name: "Patek Philippe",
    href: "/sell-patek-philippe",
    photo: "patek-philippe.png",
    alt: "Patek Philippe wristwatch",
  },
  {
    name: "Audemars Piguet",
    href: "/sell-audemars-piguet",
    photo: "audemars-piguet.png",
    alt: "Audemars Piguet wristwatch",
  },
  {
    name: "Richard Mille",
    href: "/sell-richard-mille",
    photo: "richard-mille.png",
    alt: "Richard Mille wristwatch",
  },
  {
    name: "Vacheron Constantin",
    href: "/sell-vacheron-constantin",
    photo: "vacheron-constantin.png",
    alt: "Vacheron Constantin wristwatch",
  },
  {
    name: "A. Lange & Söhne",
    href: "/sell-a-lange-sohne",
    photo: "a-lange-sohne.png",
    alt: "A. Lange & Söhne wristwatch",
  },
  {
    name: "F.P. Journe",
    href: "/sell-fp-journe",
    photo: "fp-journe.png",
    alt: "F.P. Journe wristwatch",
  },
  {
    name: "Breguet",
    href: "/sell-breguet",
    photo: "breguet.png",
    alt: "Breguet wristwatch",
  },
  {
    name: "Jaeger-LeCoultre",
    href: "/sell-jaeger-lecoultre",
    photo: "jaeger-lecoultre.png",
    alt: "Jaeger-LeCoultre wristwatch",
  },
  {
    name: "Cartier",
    href: "/sell-cartier",
    photo: "cartier.png",
    alt: "Cartier wristwatch",
  },
  {
    name: "IWC",
    href: "/sell-iwc",
    photo: "iwc.png",
    alt: "IWC wristwatch",
  },
  {
    name: "Hublot",
    href: "/sell-hublot",
    photo: "hublot.png",
    alt: "Hublot wristwatch",
  },
  {
    name: "Omega",
    href: "/sell-omega",
    photo: "omega.png",
    alt: "Omega wristwatch",
  },
  {
    name: "Tudor",
    href: "/sell-luxury-watches",
    photo: "tudor.png",
    alt: "Tudor wristwatch",
  },
];

const arrowClass =
  "relative z-10 grid h-10 w-10 shrink-0 " +
  "place-items-center rounded-full " +
  "border border-[#30104B]/15 " +
  "bg-white text-[#30104B] " +
  "shadow-[0_4px_18px_rgba(48,16,75,0.08)] " +
  "transition-[background-color,border-color,box-shadow,transform] " +
  "duration-300 ease-out " +
  "hover:-translate-y-0.5 " +
  "hover:border-[#C8A75E] " +
  "hover:bg-[#30104B] hover:text-white " +
  "hover:shadow-[0_8px_24px_rgba(48,16,75,0.15)] " +
  "focus-visible:outline-2 " +
  "focus-visible:outline-offset-2 " +
  "focus-visible:outline-[#30104B] " +
  "disabled:cursor-default " +
  "disabled:opacity-35 " +
  "disabled:hover:translate-y-0 " +
  "disabled:hover:border-[#30104B]/15 " +
  "disabled:hover:bg-white " +
  "disabled:hover:text-[#30104B] " +
  "disabled:hover:shadow-none " +
  "motion-reduce:transition-none " +
  "motion-reduce:transform-none " +
  "sm:h-11 sm:w-11";

function ArrowIcon({
  direction,
}: {
  direction: "left" | "right";
}) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {direction === "left" ? (
        <>
          <path d="M19 12H5" />
          <path d="m11 18-6-6 6-6" />
        </>
      ) : (
        <>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </>
      )}
    </svg>
  );
}

export default function FeaturedBrands() {
  const trackRef = useRef<HTMLUListElement>(null);

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [failedPhotos, setFailedPhotos] = useState<
    string[]
  >([]);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const updateControls = () => {
      const maxScroll = Math.max(
        0,
        track.scrollWidth - track.clientWidth,
      );

      setAtStart(track.scrollLeft <= 2);
      setAtEnd(track.scrollLeft >= maxScroll - 2);
    };

    updateControls();

    track.addEventListener("scroll", updateControls, {
      passive: true,
    });

    const resizeObserver = new ResizeObserver(
      updateControls,
    );

    resizeObserver.observe(track);

    return () => {
      track.removeEventListener(
        "scroll",
        updateControls,
      );

      resizeObserver.disconnect();
    };
  }, []);

  function scrollCards(direction: -1 | 1) {
    const track = trackRef.current;

    if (!track) return;

    const first = track.children.item(0) as
      | HTMLElement
      | null;

    const second = track.children.item(1) as
      | HTMLElement
      | null;

    if (!first || !second) return;

    const step =
      second.offsetLeft - first.offsetLeft;

    if (step <= 0) return;

    const nextCard =
      Math.round(track.scrollLeft / step) +
      direction;

    const maxScroll = Math.max(
      0,
      track.scrollWidth - track.clientWidth,
    );

    const target = Math.min(
      maxScroll,
      Math.max(0, nextCard * step),
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollTo({
      left: target,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  function handlePhotoError(photo: string) {
    setFailedPhotos((current) =>
      current.includes(photo)
        ? current
        : [...current, photo],
    );
  }

  return (
    <section
      aria-labelledby="featured-brands-heading"
      className="
        relative overflow-hidden
        bg-[#F7F0E3]
        py-16 sm:py-18 lg:py-20
      "
      style={sectionFont}
    >
      {/* Original background effect */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
        "
        style={{
          background:
            "radial-gradient(circle at 50% 5%, rgba(200,167,94,0.08), transparent 40%)",
        }}
      />

      <div
        className="
          relative z-10 mx-auto
          max-w-7xl px-5 sm:px-6
        "
      >
        {/* Original section content */}
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="
              text-[10px] font-medium
              uppercase leading-5
              tracking-[0.3em]
              text-[#9A7A3B]
              sm:text-[11px]
            "
          >
            Featured Brands
          </p>

          <h2
            id="featured-brands-heading"
            className="
              mt-4 text-3xl font-normal
              leading-[1.15]
              tracking-[-0.035em]
              text-[#211A26]
              sm:text-4xl lg:text-[44px]
            "
          >
            Iconic Brands. Exceptional Timepieces.
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-[580px]
              text-[13px] font-normal
              leading-[1.9]
              tracking-[0.01em]
              text-[#211A26]/70
              sm:text-[14px]
            "
          >
            We focus on desirable luxury and collectible
            watches from some of the world&apos;s most
            recognised watchmakers.
          </p>
        </div>

        {/* Carousel with arrows on both sides */}
        <div
          className="
            mt-10 grid
            grid-cols-[auto_minmax(0,1fr)_auto]
            items-center gap-2
            sm:mt-12 sm:gap-3
            lg:gap-5
          "
        >
          {/* Previous arrow */}
          <button
            type="button"
            aria-label="Previous watch brand"
            aria-controls="featured-watch-cards"
            className={arrowClass}
            disabled={atStart}
            onClick={() => scrollCards(-1)}
          >
            <ArrowIcon direction="left" />
          </button>

          {/* Cards track */}
          <ul
            id="featured-watch-cards"
            ref={trackRef}
            aria-label="Featured watch brands"
            className="
              grid w-full min-w-0
              list-none grid-flow-col
              auto-cols-[calc((100%_-_16px)/2)]
              gap-4
              overflow-x-auto
              overscroll-x-contain
              snap-x snap-mandatory
              scroll-p-1 scroll-smooth
              p-1 pb-5
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
              sm:auto-cols-[calc((100%_-_48px)/4)]
              sm:gap-4
              lg:gap-5
              lg:auto-cols-[calc((100%_-_60px)/4)]
              motion-reduce:scroll-auto
            "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {brands.map((brand) => (
              <li
                key={brand.name}
                className="
                  min-w-0
                  snap-start
                "
              >
                <Link
                  href={brand.href}
                  className="
                    group flex h-full
                    min-w-0 flex-col
                    overflow-hidden
                    rounded-2xl
                    border border-[#30104B]/12
                    bg-white
                    text-[#30104B]
                    no-underline
                    shadow-[0_5px_18px_rgba(48,16,75,0.07)]
                    transition-[transform,box-shadow,border-color]
                    duration-500
                    ease-out
                    hover:-translate-y-1
                    hover:border-[#C8A75E]/70
                    hover:shadow-[0_14px_34px_rgba(48,16,75,0.14)]
                    focus-visible:outline-2
                    focus-visible:-outline-offset-2
                    focus-visible:outline-[#C8A75E]
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                    sm:rounded-[22px]
                    lg:rounded-3xl
                  "
                >
                  {/* Original watch image */}
                  <div
                    className="
                      relative aspect-[4/5]
                      w-full shrink-0
                      overflow-hidden
                      bg-[#30104B]
                    "
                  >
                    {!failedPhotos.includes(
                      brand.photo,
                    ) ? (
                      <Image
                        src={`${photoFolder}/${brand.photo}`}
                        alt={brand.alt}
                        fill
                        sizes={photoSizes}
                        className="
                          object-contain
                          transition-transform
                          duration-700
                          ease-out
                          group-hover:scale-[1.035]
                          motion-reduce:transform-none
                          motion-reduce:transition-none
                        "
                        onError={() =>
                          handlePhotoError(brand.photo)
                        }
                      />
                    ) : (
                      <div
                        className="
                          absolute inset-0
                          grid place-items-center
                          bg-[#F7F0E3] p-2
                        "
                      >
                        <span
                          className="
                            text-center text-xs
                            leading-tight
                            text-[#211A26]/60
                          "
                        >
                          Image unavailable
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Original brand name */}
                  <span
                    className="
                      grid min-h-16
                      flex-1 place-items-center
                      px-2 py-3
                      text-center
                      text-[13px]
                      font-semibold
                      leading-tight
                      [overflow-wrap:anywhere]
                      sm:px-3 sm:text-sm
                    "
                  >
                    {brand.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Next arrow */}
          <button
            type="button"
            aria-label="Next watch brand"
            aria-controls="featured-watch-cards"
            className={arrowClass}
            disabled={atEnd}
            onClick={() => scrollCards(1)}
          >
            <ArrowIcon direction="right" />
          </button>
        </div>

        {/* Original Explore All Brands button */}
        <div className="mt-9 flex justify-center">
          <Link
            href="/brands"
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
            Explore All Brands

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
