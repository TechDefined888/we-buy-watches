
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  {
    label: "Sell Your Timepiece",
    href: "/sell-luxury-watches",
  },
  { label: "Our Process", href: "/how-it-works" },
  { label: "Watch Brands", href: "/brands" },
];

const brands = [
  { label: "Rolex", href: "/sell-rolex" },
  {
    label: "Patek Philippe",
    href: "/sell-patek-philippe",
  },
  {
    label: "Audemars Piguet",
    href: "/sell-audemars-piguet",
  },
  {
    label: "Richard Mille",
    href: "/sell-richard-mille",
  },
];

const legalLinks = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms of Use",
    href: "/terms",
  },
];

const flags = [
  {
    src: "/images/flags/aboriginal-flag.png",
    alt: "Australian Aboriginal flag",
  },
  {
    src: "/images/flags/torres-strait-islander-flag (1).png",
    alt: "Torres Strait Islander flag",
  },
  {
    src: "/images/flags/australia.png",
    alt: "Australian flag",
  },
];

const sectionFont = {
  fontFamily: "var(--font-nav, Arial), sans-serif",
};

const headingClassName = `
  m-0 mb-6
  text-[12px] font-bold
  uppercase tracking-[0.16em]
  leading-6 text-[#30104B]
`;

const linkClassName = `
  inline-flex w-fit
  items-center rounded-sm
  text-[13px] font-medium
  leading-7 text-[#39313C]
  transition-colors duration-300
  hover:text-[#A17A35]
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-[#30104B]
  motion-reduce:transition-none
`;

export default function Footer() {
  return (
    <footer
      className="
        overflow-hidden
        bg-white text-[#211A26]
      "
      style={sectionFont}
    >
      {/* Main footer container */}
      <div
        className="
          mx-auto max-w-[1600px]
          px-5 sm:px-8 lg:px-12
        "
      >
        <div
          className="
            grid grid-cols-1
            gap-x-10 gap-y-12
            py-14
            sm:grid-cols-2
            sm:py-16
            lg:grid-cols-[1.1fr_0.7fr_0.9fr_1.25fr]
            lg:gap-x-10
            lg:py-20
            xl:gap-x-14
          "
        >
          {/* BRAND SECTION */}
          <div
            className="
              flex min-w-0 flex-col
              items-center text-center
              sm:items-start sm:text-left
            "
          >
            <Link
              href="/"
              aria-label="We Buy Watches home"
              className="
                group flex max-w-full
                flex-col items-center
                rounded-sm
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#30104B]
                sm:items-start
              "
            >
              {/* Logo */}
              <Image
                src="/logo/we-buy-watches-logo.png"
                alt=""
                width={150}
                height={150}
                sizes="150px"
                className="
                  h-[130px] w-[130px]
                  object-contain
                  transition-transform
                  duration-500
                  group-hover:scale-[1.04]
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                  sm:h-[140px] sm:w-[140px]
                "
              />

              {/* Brand name */}
              <span
                className="
                  mt-4 block
                  text-center
                  text-[19px] font-bold
                  uppercase leading-7
                  tracking-[0.1em]
                  text-[#30104B]
                  sm:text-left sm:text-[18px]
                "
              >
                We Buy Watches
              </span>

              {/* Brand subtitle */}
              <span
                className="
                  mt-2 block
                  text-center
                  text-[10px]
                  font-medium uppercase
                  leading-5
                  tracking-[0.19em]
                  text-[#9A7A3B]
                  sm:text-left
                "
              >
                Luxury Watch Referrals
              </span>
            </Link>

            {/* Brand description */}
            <p
              className="
                mb-0 mt-6
                max-w-[310px]
                text-center
                text-[13px]
                leading-[1.9]
                text-[#5C5260]
                sm:text-left
              "
            >
              Connecting owners of exceptional
              timepieces with participating dealers.
            </p>
          </div>

          {/* EXPLORE SECTION */}
          <nav
            aria-label="Footer navigation"
            className="
              min-w-0
              text-center sm:text-left
            "
          >
            <h3 className={headingClassName}>
              Explore
            </h3>

            <ul
              className="
                m-0 flex list-none
                flex-col items-center
                gap-3 p-0
                sm:items-start
              "
            >
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={linkClassName}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* FEATURED BRANDS SECTION */}
          <nav
            aria-label="Featured watch brands"
            className="
              min-w-0
              text-center sm:text-left
            "
          >
            <h3 className={headingClassName}>
              Featured Brands
            </h3>

            <ul
              className="
                m-0 flex list-none
                flex-col items-center
                gap-3 p-0
                sm:items-start
              "
            >
              {brands.map((brand) => (
                <li key={brand.href}>
                  <Link
                    href={brand.href}
                    className={linkClassName}
                  >
                    {brand.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/brands"
              className="
                group mt-6 inline-flex
                min-h-10 items-center
                justify-center gap-3
                rounded-sm
                text-[11px] font-bold
                uppercase
                tracking-[0.1em]
                text-[#30104B]
                transition-colors
                duration-300
                hover:text-[#A17A35]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#30104B]
                motion-reduce:transition-none
              "
            >
              Explore All Brands

              <span
                aria-hidden="true"
                className="
                  text-[17px]
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                "
              >
                →
              </span>
            </Link>
          </nav>

          {/* ACKNOWLEDGEMENT OF COUNTRY */}
          <div className="min-w-0">
            <div
              className="
                flex h-full flex-col
                rounded-[22px]
                bg-[#F7F0E3]
                px-5 py-7
                shadow-[0_8px_26px_rgba(33,26,38,0.04)]
                sm:px-6 sm:py-8
                xl:px-7
              "
            >
              <h3
                className="
                  m-0 mb-5
                  text-center
                  text-[13px] font-bold
                  leading-6
                  tracking-[0.025em]
                  text-[#30104B]
                  lg:text-left
                "
              >
                Acknowledgement of Country
              </h3>

              {/* Original acknowledgement text */}
              <p
                className="
                  m-0
                  text-center
                  text-[13px]
                  leading-[1.9]
                  text-[#514653]
                  lg:text-left
                "
              >
                We Buy Watches acknowledges the
                Traditional Custodians of Country
                throughout Australia and their
                continuing connection to land, waters
                and community. We pay our respects
                to Aboriginal and Torres Strait
                Islander peoples and to Elders past
                and present.
              </p>

              {/* Three Australian flags */}
              <div
                className="
                  mt-auto flex flex-wrap
                  items-center justify-center
                  gap-2.5 pt-7
                  xl:gap-3
                "
                aria-label="Australian Aboriginal, Torres Strait Islander and Australian flags"
              >
                {flags.map((flag) => (
                  <div
                    key={flag.src}
                    className="
                      flex h-[46px] w-[70px]
                      shrink-0
                      items-center justify-center
                      overflow-hidden
                      rounded-[7px]
                      bg-white p-1
                      shadow-[0_3px_12px_rgba(33,26,38,0.10)]
                      transition-transform
                      duration-300
                      hover:-translate-y-0.5
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                  >
                    <Image
                      src={flag.src}
                      alt={flag.alt}
                      width={64}
                      height={36}
                      sizes="64px"
                      className="
                        h-[36px] w-[64px]
                        rounded-[3px]
                        object-cover
                      "
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div
          className="
            flex flex-col
            items-center gap-4
            border-t border-[#30104B]/10
            py-7 text-center
            lg:flex-row
            lg:justify-between
            lg:gap-6 lg:text-left
          "
        >
          {/* Copyright */}
          <p
            className="
              m-0 text-[11px]
              leading-6
              text-[#5C5260]
            "
          >
            © 2026 We Buy Watches. All rights
            reserved.
          </p>

          {/* Legal links */}
          <nav aria-label="Footer legal information">
            <ul
              className="
                m-0 flex list-none
                flex-wrap items-center
                justify-center
                gap-x-6 gap-y-2 p-0
              "
            >
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="
                      inline-flex min-h-10
                      items-center rounded-sm
                      text-[11px]
                      leading-6
                      text-[#5C5260]
                      transition-colors
                      duration-300
                      hover:text-[#30104B]
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-[#30104B]
                      motion-reduce:transition-none
                    "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer branding */}
          <p
            className="
              m-0 text-[10px]
              uppercase leading-6
              tracking-[0.15em]
              text-[#795C27]
            "
          >
            Luxury Watch Referrals · Australia
          </p>
        </div>
      </div>
    </footer>
  );
}
