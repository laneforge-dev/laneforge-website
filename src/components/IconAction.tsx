import type { ComponentProps, ReactNode } from "react";
import { Hint } from "@/components/Hint";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type IconActionProps = {
  label: string;
  outlined?: boolean;
  href?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Button>, "aria-label" | "variant" | "asChild">;

export function IconAction({ label, outlined = false, href, size = "icon-sm", className, children, ...props }: IconActionProps) {
  const variant = outlined ? "outline" : "ghost";
  const classes = cn(!outlined && "hover:bg-raised", className);

  return (
    <Hint label={label}>
      {href ? (
        <Button asChild variant={variant} size={size} className={classes}>
          <a href={href} aria-label={label} rel="noopener noreferrer">
            {children}
          </a>
        </Button>
      ) : (
        <Button variant={variant} size={size} aria-label={label} className={classes} {...props}>
          {children}
        </Button>
      )}
    </Hint>
  );
}
