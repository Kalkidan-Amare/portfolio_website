import { codeToHtml } from "shiki";

/**
 * Server-side syntax highlighting via Shiki. Themes are bundled (no network),
 * so this runs fine at build time. Highlighted HTML is generated once during
 * SSG and ships as static markup — zero client-side highlighting cost.
 */
export async function highlight(
  code: string,
  language: string
): Promise<string> {
  return codeToHtml(code, {
    lang: language,
    theme: "github-dark-default",
    transformers: [
      {
        pre(node) {
          // Let our own container own the chrome/background.
          node.properties.class = "shiki-pre";
          node.properties.style = "";
        },
      },
    ],
  });
}
