import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { SettingsRow } from "./SettingsRow";

export interface InfoRowItem {
  icon: LucideIcon;
  label: string;
  description: string;
  trailing?: ReactNode;
}

export function InfoRows({ items }: { items: InfoRowItem[] }) {
  return (
    <>
      {items.map((item) => (
        <SettingsRow
          key={item.label}
          label={
            <span className="flex items-center gap-2.5">
              <item.icon aria-hidden="true" strokeWidth={1.8} className="size-4 flex-none text-muted-foreground" />
              {item.label}
            </span>
          }
          description={<span className="block pl-[26px]">{item.description}</span>}
        >
          {item.trailing}
        </SettingsRow>
      ))}
    </>
  );
}
