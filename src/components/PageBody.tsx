import type { ComponentProps } from "react";
import { contentWidth } from "@/lib/site";
import { cn } from "@/lib/utils";

export function PageBody({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="page-body" className={cn(contentWidth, "grid grid-cols-[minmax(0,1fr)] content-start gap-10 py-8 sm:py-10", className)} {...props} />;
}
