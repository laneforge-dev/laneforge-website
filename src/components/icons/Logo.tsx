import logoSource from "@/design/brand/logo/dark.svg?raw";
import { cn } from "@/lib/utils";

const markup = logoSource
  .replace(/<title>[^<]*<\/title>/, "")
  .replace(/<rect width="818"[^>]*\/>/, "")
  .replaceAll("#F5F0E6", "currentColor")
  .replace('width="818" height="240" viewBox="0 0 818 240"', 'viewBox="63 69 692 102" aria-hidden="true" focusable="false"');

export function Logo({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("block [&>svg]:h-auto [&>svg]:w-full", className)} dangerouslySetInnerHTML={{ __html: markup }} />;
}
