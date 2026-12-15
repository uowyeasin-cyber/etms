import Link from "next/link";
import { Download, ArrowRight } from "lucide-react";
import { report } from "@/features/demo";
export function Brand() {
  return (
    <Link href="/" className="brand flex items-center gap-3">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <path fill="#39dcc2" d="M1 31V3h8l16 17V3h8v28h-8L9 14v17z" />
        <path fill="#fff" d="M1 3h8l16 17v11z" />
      </svg>
      Nexora
    </Link>
  );
}
export function Avatar({ name }: { name: string }) {
  return (
    <span aria-hidden className={"avatar hue" + (name.charCodeAt(0) % 5)}>
      {name
        .split(" ")
        .map((s) => s[0])
        .join("")}
    </span>
  );
}
export function Export() {
  const csv = [
    "Synthetic demo - Dec 11 2026,Count",
    ...report.map((row) => row.join(",")),
  ].join("\r\n");
  return (
    <a
      className="button primary"
      href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)}
      download="nexora-demo-2026-12-11.csv"
    >
      <Download size={16} />
      Export report
    </a>
  );
}
export function Heading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="heading flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}
export function View({ href }: { href: string }) {
  return (
    <Link className="inline-flex items-center gap-1 accent" href={href}>
      View all <ArrowRight size={15} />
    </Link>
  );
}
