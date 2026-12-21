import { enterKeyframes } from "./playEnter";
import { canAnimate } from "./reducedMotion";
import { maxStaggeredItems, motionDuration, motionEase, motionStagger } from "./tokens";

export const revealAttribute = "data-reveal";
export const revealReadyAttribute = "data-reveal-ready";

export function revealOnScroll(root: Document = document): void {
  const html = root.documentElement;
  if (!canAnimate() || typeof IntersectionObserver === "undefined") {
    html.removeAttribute(revealReadyAttribute);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, index) => {
          observer.unobserve(entry.target);
          entry.target.animate(enterKeyframes.rise, {
            duration: motionDuration.slow,
            easing: motionEase,
            delay: Math.min(index, maxStaggeredItems) * motionStagger,
            fill: "both",
          });
        });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );

  root.querySelectorAll(`[${revealAttribute}]`).forEach((target) => observer.observe(target));
}
