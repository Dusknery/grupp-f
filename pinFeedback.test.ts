import { describe, expect, it } from "vitest";
import { formatCoordinates, hasMovedFromOriginalGps } from "./pinFeedback";

describe("pinFeedback", () => {
  it("formats latitude and longitude with 5 decimals", () => {
    expect(formatCoordinates({ latitude: 59.104123, longitude: 18.043987 })).toBe(
      "59.10412, 18.04399",
    );
  });

  it("detects when the pin has moved more than ~1 meter from original GPS", () => {
    const original = { latitude: 59.10412, longitude: 18.04399 };
    expect(hasMovedFromOriginalGps(original, original)).toBe(false);
    expect(
      hasMovedFromOriginalGps({ latitude: 59.1045, longitude: 18.04399 }, original),
    ).toBe(true);
    expect(hasMovedFromOriginalGps(original, null)).toBe(false);
  });
});
