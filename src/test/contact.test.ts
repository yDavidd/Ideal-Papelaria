import { describe, expect, it } from "vitest";
import { whatsappLink } from "@/lib/contact";

describe("whatsappLink", () => {
  it("opens a chat with the shop's number (15) 3273-2891", () => {
    expect(whatsappLink("Olá!")).toBe("https://wa.me/551532732891?text=Ol%C3%A1!");
  });
});
