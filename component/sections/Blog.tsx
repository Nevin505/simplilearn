import Image from "next/image";
import Link from "next/link";
import type { BlogData } from "@/data/types";

type BlogProps = {
  data: BlogData;
};

export default function Blog({ data }: BlogProps) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-4 px-6 py-10 lg:px-24">
        <div className="flex max-w-[628px] flex-col items-center gap-2 text-center">
          <h2 className="text-3xl font-semibold text-[#4D4D4D] md:text-4xl">
            {data.heading}
          </h2>
          <p className="text-base text-[#717171]">{data.subtitle}</p>
        </div>

        <ul className="mt-4 grid w-full max-w-[1152px] grid-cols-1 gap-6 md:grid-cols-3">
          {data.posts.map((post) => (
            <li key={post.title} className="relative pb-16">
              <div className="overflow-hidden rounded-lg">
                <Image
                  src={post.image}
                  alt=""
                  width={368}
                  height={286}
                  className="h-[286px] w-full object-cover"
                />
              </div>

              <div className="absolute inset-x-4 bottom-0 rounded-lg bg-[#F5F7FA] px-4 py-4 text-center shadow-[0_8px_16px_rgba(171,190,209,0.4)]">
                <h3 className="mb-4 text-xl font-semibold text-[#717171]">
                  {post.title}
                </h3>
                <Link
                  href={post.href}
                  className="inline-flex items-center gap-2 text-xl font-semibold text-primary"
                >
                  {post.linkLabel}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
