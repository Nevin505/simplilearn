import Image from "next/image";
import Link from "next/link";
import type { CustomersData } from "@/data/types";

type CustomersProps = {
  data: CustomersData;
};

export default function Customers({ data }: CustomersProps) {
  return (
    <section className="w-full bg-[#F5F7FA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-10 lg:flex-row lg:items-center lg:gap-16 lg:px-24">
        <div className="relative mx-auto h-[260px] w-full max-w-[260px] shrink-0 overflow-hidden rounded-lg lg:mx-0">
          <Image
            src={data.image.src}
            alt={data.image.alt}
            fill
            className="object-cover"
            sizes="260px"
          />
        </div>

        <div className="flex flex-1 flex-col gap-6">
          <p className="text-base leading-6 text-[#717171]">{data.quote}</p>

          <div className="flex flex-col gap-1">
            <p className="text-xl font-semibold text-primary">
              {data.author.name}
            </p>
            <p className="text-base text-[#89939E]">{data.author.title}</p>
          </div>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap items-center gap-6 md:gap-8">
              {data.logos.map((logo) => (
                <li key={logo}>
                  <Image
                    src={logo}
                    alt="Customer logo"
                    width={48}
                    height={48}
                    className="h-12 w-12 object-contain"
                  />
                </li>
              ))}
            </ul>

            <Link
              href={data.link.href}
              className="inline-flex shrink-0 items-center gap-2 text-xl font-semibold text-primary"
            >
              {data.link.label}
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
