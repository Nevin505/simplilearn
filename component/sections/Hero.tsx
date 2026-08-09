import Image from "next/image";
import type { HeroData } from "@/data/types";
import Button from "../ui/Button";

type HeroProps = {
  data: HeroData;
};

export default function Hero({ data }: HeroProps) {
  return (
    <section className="w-full bg-[#F5F7FA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 pb-10 pt-16 lg:px-24 lg:pt-24">
        <div className="flex w-full flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="flex max-w-[657px] flex-col items-start gap-8">
            <div className="flex flex-col gap-4">
              <h1 className="text-4xl font-semibold leading-tight text-[#4D4D4D] md:text-5xl lg:text-[64px] lg:leading-[76px]">
                {data.title}{" "}
                <span className="text-primary">{data.highlight}</span>
              </h1>
              <p className="text-base text-[#717171]">{data.subtitle}</p>
            </div>
            <Button variant="primary" className="rounded px-8 py-3.5 text-base">
              {data.cta}
            </Button>
          </div>

          <div className="relative w-full max-w-[391px] shrink-0">
            <Image
              src={data.image.src}
              alt={data.image.alt}
              width={data.image.width ?? 391}
              height={data.image.height ?? 407}
              className="h-auto w-full"
              priority
            />
          </div>
        </div>

        <div
          className="mt-12 flex items-center gap-2 lg:mt-16"
          aria-label="Carousel pagination"
        >
          {Array.from({ length: data.dots }).map((_, index) => (
            <span
              key={index}
              className={`size-2.5 rounded-full ${
                index === data.activeDot ? "bg-primary" : "bg-primary/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
