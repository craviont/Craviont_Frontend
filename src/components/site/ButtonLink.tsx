import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { Arrow } from "./icons";

interface Props { href: string; children: string; className?: string }

/** The main button. It takes its colours from the section it sits in. */
export function ButtonLink({ href, children, className }: Props) {
  return <Link href={href} className={cn("btn", className)}>{children}<Arrow /></Link>;
}
