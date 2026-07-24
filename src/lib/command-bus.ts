/** Tiny event bus so any component (e.g. the header button) can open the
 *  command palette without prop drilling or a global store. */
const OPEN_EVENT = "portfolio:command-open";

export function openCommandPalette(): void {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

export function onOpenCommandPalette(handler: () => void): () => void {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
