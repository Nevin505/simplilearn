import Image from "next/image";
import type { ContentBlockData } from "@/data/types";
import Button from "../ui/Button";

type ContentBlockProps = {
  data: ContentBlockData;
};

export default function ContentBlock({ data }: ContentBlockProps) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 px-6 py-10 lg:flex-row lg:justify-between lg:gap-16 lg:px-24">
        <div className="relative w-full max-w-[442px] shrink-0">
          <Image
            src={data.image.src}
            alt={data.image.alt}
            width={data.image.width ?? 442}
            height={data.image.height ?? 433}
            className="h-auto w-full"
          />
        </div>

        <div className="flex max-w-[661px] flex-col items-start gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-semibold text-[#4D4D4D] md:text-4xl">
              {data.heading}
            </h2>
            <p className="text-sm leading-5 text-[#717171]">{data.body}</p>
          </div>
          <Button variant="primary" className="rounded px-8 py-3.5 text-base">
            {data.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
