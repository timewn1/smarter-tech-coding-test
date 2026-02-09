// src/sort.test.ts
import { describe, it, expect } from "vitest";
import { sort } from "./sort";

describe("sort()", () => {
    it("returns STANDARD for small/light", () => {
        expect(sort(10, 10, 10, 1)).toBe("STANDARD");
    });
});
