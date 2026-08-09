import Image from "next/image";
import type { CommunityData } from "@/data/types";

type CommunityProps = {
  data: CommunityData;
};

export default function Community({ data }: CommunityProps) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-4 px-6 py-10 lg:px-24">
        <div className="flex max-w-[542px] flex-col items-center gap-2 text-center">
          <h2 className="text-3xl font-semibold text-[#4D4D4D] md:text-4xl">
            {data.heading}
          </h2>
          <p className="text-base text-[#717171]">{data.subtitle}</p>
        </div>

        <ul className="mt-4 grid w-full max-w-[1152px] grid-cols-1 gap-6 md:grid-cols-3">
          {data.cards.map((card) => (
            <li
              key={card.title}
              className="flex flex-col items-center gap-4 rounded-lg bg-white px-8 py-6 text-center shadow-[0_2px_4px_rgba(171,190,209,0.2)]"
            >
              <Image
                src={card.icon}
                alt=""
                width={65}
                height={56}
                className="h-14 w-auto"
              />
              <h3 className="max-w-[230px] text-2xl font-bold text-[#4D4D4D]">
                {card.title}
              </h3>
              <p className="text-sm text-[#717171]">{card.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
