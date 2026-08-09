import Image from "next/image";
import type { StatsData } from "@/data/types";

type StatsProps = {
  data: StatsData;
};

export default function Stats({ data }: StatsProps) {
  return (
    <section className="w-full bg-[#F5F7FA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 px-6 py-12 lg:flex-row lg:justify-between lg:gap-16 lg:px-24">
        <div className="flex max-w-[540px] flex-col gap-2">
          <h2 className="text-3xl font-semibold text-[#4D4D4D] md:text-4xl">
            {data.title}{" "}
            <span className="text-primary">{data.highlight}</span>
          </h2>
          <p className="text-base text-[#18191F]">{data.subtitle}</p>
        </div>

        <ul className="grid w-full max-w-[540px] grid-cols-1 gap-8 sm:grid-cols-2">
          {data.items.map((stat) => (
            <li key={stat.label} className="flex items-center gap-4">
              <Image
                src={stat.icon}
                alt=""
                width={48}
                height={48}
                className="size-12 shrink-0 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-[#4D4D4D] md:text-[28px]">
                  {stat.value}
                </span>
                <span className="text-base text-[#717171]">{stat.label}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
