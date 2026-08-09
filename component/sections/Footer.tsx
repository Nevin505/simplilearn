import Image from "next/image";
import Link from "next/link";
import type { FooterData } from "@/data/types";

type FooterProps = {
  data: FooterData;
};

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full bg-[#263238]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16 lg:px-24">
        <div className="flex flex-col gap-6">
          <Link href={data.logo.href} className="flex items-center gap-2">
            <Image
              src={data.logo.src}
              alt={data.logo.alt}
              width={35}
              height={24}
            />
            <span className="text-xl font-bold tracking-tight text-white">
              {data.logo.label}
            </span>
          </Link>

          <div className="text-sm leading-5 text-[#F5F7FA]">
            {data.copyright.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <ul className="flex items-center gap-3">
            {data.socials.map((social) => (
              <li key={social.name}>
                <Link href={social.href} aria-label={social.name}>
                  <Image
                    src={social.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="size-8"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold text-white">
            {data.company.heading}
          </h3>
          <ul className="flex flex-col gap-3">
            {data.company.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-[#F5F7FA] transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold text-white">
            {data.support.heading}
          </h3>
          <ul className="flex flex-col gap-3">
            {data.support.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-[#F5F7FA] transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold text-white">
            {data.newsletter.heading}
          </h3>
          <form className="relative w-full max-w-[255px]">
            <label htmlFor="newsletter-email" className="sr-only">
              {data.newsletter.placeholder}
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder={data.newsletter.placeholder}
              className="w-full rounded-md bg-[#515B60] py-3 pr-12 pl-3 text-sm text-white placeholder:text-[#D9DBE1] outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="absolute top-1/2 right-3 -translate-y-1/2"
            >
              <Image
                src={data.newsletter.sendIcon}
                alt=""
                width={18}
                height={18}
              />
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
