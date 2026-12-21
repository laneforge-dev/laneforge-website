import type { ReactNode } from "react";
import { CopyButton } from "@/components/CopyButton";
import { cn } from "@/lib/utils";

interface CommandBlockProps {
  label: ReactNode;
  command: string;
  prompt?: boolean;
  className?: string;
}

export function CommandBlock({ label, command, prompt = false, className }: CommandBlockProps) {
  return (
    <div data-slot="command-block" className={cn("min-w-0 overflow-hidden rounded-lg bg-raised/60 text-left", className)}>
      <div className="flex min-h-10 items-center justify-between gap-3 py-1 pr-1.5 pl-3.5">
        <span className="font-mono text-[11px] text-muted-foreground">{label}</span>
        <CopyButton value={command} />
      </div>
      <pre className="overflow-x-auto px-3.5 pt-0.5 pb-3.5 font-mono text-[13px] leading-6 text-text">
        <code>
          {prompt && (
            <span aria-hidden="true" className="mr-2.5 select-none text-faint">
              $
            </span>
          )}
          {command}
        </code>
      </pre>
    </div>
  );
}
