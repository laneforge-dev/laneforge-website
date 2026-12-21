import { Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { t } from "@/i18n";
import { cn } from "@/lib/utils";
import { screenText, type Screen, type ScreenImage } from "./screenData";

function ThemedImage({ image, alt, sizes, className }: { image: ScreenImage; alt: string; sizes: string; className: string }) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn("h-auto w-full rounded-md", className)}
    />
  );
}

function ThemedPair({ screen, sizes }: { screen: Screen; sizes: string }) {
  const alt = t(screenText[screen.id].alt);
  return (
    <>
      <ThemedImage image={screen.light} alt={alt} sizes={sizes} className="dark:hidden" />
      <ThemedImage image={screen.dark} alt={alt} sizes={sizes} className="hidden dark:block" />
    </>
  );
}

export function StepScreenshot({ screen }: { screen: Screen }) {
  const text = screenText[screen.id];
  return (
    <Dialog>
      <div className="grid gap-2">
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            aria-label={t("how.enlarge", { title: t(text.tab) })}
            className="group relative block h-auto w-full overflow-hidden rounded-lg bg-raised/60 p-1.5 hover:bg-raised hover:shadow-none active:scale-100"
          >
            <ThemedPair screen={screen} sizes="(max-width: 768px) calc(100vw - 2rem), 520px" />
            <span aria-hidden="true" className="absolute top-3 right-3 grid size-7 place-items-center rounded-md bg-surface/90 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Maximize2 className="size-3.5" />
            </span>
          </Button>
        </DialogTrigger>
        <p className="text-[12px] text-muted-foreground">{t(text.caption)}</p>
      </div>
      <DialogContent className="w-[min(1200px,calc(100vw-2rem))] gap-3 p-3 sm:max-w-none">
        <DialogHeader className="pr-10 pl-1">
          <DialogTitle className="text-[14px] font-semibold tracking-normal">{t(text.tab)}</DialogTitle>
          <DialogDescription className="text-[12px]">{t(text.caption)}</DialogDescription>
        </DialogHeader>
        <ThemedPair screen={screen} sizes="min(1200px, 100vw)" />
      </DialogContent>
    </Dialog>
  );
}
