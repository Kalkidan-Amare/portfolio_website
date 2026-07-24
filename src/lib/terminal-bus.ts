/** Event bus to open the hidden terminal easter egg from anywhere. */
const OPEN_EVENT = "portfolio:terminal-open";

export function openTerminal(): void {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

export function onOpenTerminal(handler: () => void): () => void {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
