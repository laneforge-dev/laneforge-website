import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { CrossFade } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { t } from "@/i18n";
import { cn } from "@/lib/utils";

const resetAfter = 2_000;

interface CopyButtonProps {
  value: string;
  className?: string;
}

export function CopyButton({ value, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), resetAfter);
  };

  const label = copied ? t("copy.copied") : t("copy.copy");

  return (
    <Button variant="ghost" size="xs" aria-label={label} className={cn("hover:bg-raised", className)} onClick={() => void copy()}>
      <CrossFade value={copied} motion="fade" duration="fast" className="inline-flex items-center gap-1">
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span aria-hidden="true">{label}</span>
      </CrossFade>
    </Button>
  );
}
