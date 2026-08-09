import Image from "next/image";
import type { ClientsData } from "@/data/types";

type ClientsProps = {
  data: ClientsData;
};

export default function Clients({ data }: ClientsProps) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-4 px-6 py-10 lg:px-24">
        <div className="flex max-w-[1110px] flex-col items-center gap-2 text-center">
          <h2 className="text-3xl font-semibold text-[#4D4D4D] md:text-4xl">
            {data.heading}
          </h2>
          <p className="text-base text-[#717171]">{data.subtitle}</p>
        </div>

        <ul className="mt-4 flex w-full max-w-[1152px] flex-wrap items-center justify-between gap-6">
          {data.logos.map((logo) => (
            <li key={logo} className="flex items-center justify-center">
              <Image
                src={logo}
                alt="Client logo"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
