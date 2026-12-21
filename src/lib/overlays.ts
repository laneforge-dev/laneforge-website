const tooltipEscapes = new WeakSet<Event>();

export function markTooltipEscape(event: Event) {
  tooltipEscapes.add(event);
}

export function keyHandledElsewhere(event: KeyboardEvent): boolean {
  return event.defaultPrevented && !tooltipEscapes.has(event);
}
