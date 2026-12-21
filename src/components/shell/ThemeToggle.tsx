import { Moon, Sun } from "lucide-react";
import { IconAction } from "@/components/IconAction";
import { CrossFade } from "@/components/motion";
import { t } from "@/i18n";
import { useResolvedTheme } from "@/lib/theme";

export function ThemeToggle() {
  const [theme, setMode] = useResolvedTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <IconAction label={next === "light" ? t("theme.useLight") : t("theme.useDark")} onClick={() => setMode(next)}>
      <CrossFade value={theme} motion="fade" duration="fast" className="inline-flex">
        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </CrossFade>
    </IconAction>
  );
}
