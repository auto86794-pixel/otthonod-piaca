import type { AnchorHTMLAttributes, ReactNode } from "react";

type CtaLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

export default function CtaLink({ href, children, ...props }: CtaLinkProps) {
  return <a href={href} {...props}>{children}</a>;
}
