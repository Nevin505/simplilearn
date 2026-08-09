import type { CtaData } from "@/data/types";
import Button from "../ui/Button";

type CTAProps = {
  data: CtaData;
};

export default function CTA({ data }: CTAProps) {
  return (
    <section className="w-full bg-[#F5F7FA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8 px-6 py-16 text-center lg:px-24">
        <h2 className="max-w-[720px] text-3xl font-semibold text-[#263238] md:text-5xl md:leading-[60px]">
          {data.heading}
        </h2>
        <Button
          variant="primary"
          className="gap-2 rounded px-8 py-3.5 text-base"
        >
          {data.button}
          <span aria-hidden>→</span>
        </Button>
      </div>
    </section>
  );
}
