import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function ZanvexisLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("lucide lucide-activity", props.className)}
      {...props}
    >
      <path d="M7.5 3L16.5 21" />
      <path d="M16.5 3L7.5 21" />
      <path d="M3 12H21" />
    </svg>
  );
}
