import { describe, it, expect } from "vitest";
import { products, courses, testimonials, galleryCollections, bespokeStyles, fabricOptions, embellishments } from "../client/src/lib/data";

describe("AL COUTURE Data", () => {
  it("products array has 12 items with required fields", () => {
    expect(products.length).toBe(12);
    products.forEach((p) => {
      expect(p.id).toBeTypeOf("number");
      expect(p.name).toBeTypeOf("string");
      expect(p.price).toBeGreaterThan(0);
      expect(p.sizes.length).toBeGreaterThan(0);
      expect(p.colors.length).toBeGreaterThan(0);
      expect(p.image).toContain("https://");
    });
  });

  it("courses array has 3 items with required fields", () => {
    expect(courses.length).toBe(3);
    courses.forEach((c) => {
      expect(c.title).toBeTypeOf("string");
      expect(c.price).toBeGreaterThan(0);
      expect(c.curriculum.length).toBeGreaterThan(0);
    });
  });

  it("testimonials have client and student types", () => {
    const clients = testimonials.filter((t) => t.type === "client");
    const students = testimonials.filter((t) => t.type === "student");
    expect(clients.length).toBeGreaterThan(0);
    expect(students.length).toBeGreaterThan(0);
  });

  it("gallery collections have 3 collections with images", () => {
    expect(galleryCollections.length).toBe(3);
    galleryCollections.forEach((c) => {
      expect(c.images.length).toBeGreaterThan(0);
      c.images.forEach((img) => {
        expect(img.src).toContain("https://");
      });
    });
  });

  it("bespoke styles have base prices", () => {
    expect(bespokeStyles.length).toBe(3);
    bespokeStyles.forEach((s) => {
      expect(s.basePrice).toBeGreaterThan(0);
    });
  });

  it("fabric options and embellishments exist", () => {
    expect(fabricOptions.length).toBeGreaterThan(0);
    expect(embellishments.length).toBeGreaterThan(0);
  });
});
