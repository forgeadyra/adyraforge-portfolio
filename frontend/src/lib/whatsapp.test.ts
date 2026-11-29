import { describe, expect, it } from "vitest";

import { whatsappUrl } from "./whatsapp";

describe("whatsappUrl", () => {
  it("builds a wa.me link from an international number", () => {
    const url = whatsappUrl("+91 98765-43210");
    expect(url?.startsWith("https://wa.me/919876543210?text=")).toBe(true);
  });

  it.each([undefined, "", "0987654321", "12345", "+91 98765 4321O", "1".repeat(16)])(
    "returns null for %s",
    (raw) => expect(whatsappUrl(raw)).toBeNull(),
  );
});
