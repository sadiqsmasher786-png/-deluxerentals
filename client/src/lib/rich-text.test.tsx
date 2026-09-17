import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { RichText } from "./rich-text";

describe("RichText", () => {
  it("turns a marketplace citation into an external link", () => {
    const html = renderToStaticMarkup(
      <RichText text="Compare live inventory on [Milkiyat](https://milkiyat.com/) before you book a viewing." />,
    );

    expect(html).toContain('href="https://milkiyat.com/"');
    expect(html).toContain("rel=\"noopener noreferrer\"");
    expect(html).toContain("Milkiyat");
  });
});
