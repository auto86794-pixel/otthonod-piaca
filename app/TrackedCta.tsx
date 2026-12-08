"use client";

import { track } from "@vercel/analytics";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type TrackedCtaProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  location: string;
  children: ReactNode;
};

export default function TrackedCta({ href, location, children, ...props }: TrackedCtaProps) {
  return (
    <a
      href={href}
      {...props}
      onClick={(event) => {
        props.onClick?.(event);
        track("valuation_cta_click", { location });
      }}
    >
      {children}
    </a>
  );
}
