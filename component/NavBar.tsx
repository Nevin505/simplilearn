"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { NavbarData } from "@/data/types";
import Button from "./ui/Button";

type NavBarProps = {
  data: NavbarData;
};

export default function NavBar({ data }: NavBarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-[#F5F7FA]">
      <nav className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-4 lg:px-24">
        <Link href={data.logo.href} className="flex items-center gap-2">
          <Image
            src={data.logo.src}
            alt={data.logo.alt}
            width={35}
            height={24}
            priority
          />
          <span className="text-xl font-bold tracking-tight text-[#263238]">
            {data.logo.label}
          </span>
        </Link>

        <ul className="hidden items-center gap-8 min-[800px]:flex">
          {data.links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm text-[#4D4D4D] transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 min-[800px]:flex">
          <Button variant="secondary" className="bg-transparent px-4">
            {data.actions.login}
          </Button>
          <Button variant="primary">{data.actions.signup}</Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex flex-col justify-center gap-1.5 p-2 min-[800px]:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span
            className={`block h-0.5 w-6 bg-[#263238] transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#263238] transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#263238] transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {open && (
        <div className="border-t border-[#E5E7EB] px-6 py-4 min-[800px]:hidden">
          <ul className="flex flex-col gap-4">
            {data.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="block text-base text-[#4D4D4D] transition-colors hover:text-primary"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button
              variant="secondary"
              className="bg-transparent"
              onClick={() => setOpen(false)}
            >
              {data.actions.login}
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              {data.actions.signup}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
