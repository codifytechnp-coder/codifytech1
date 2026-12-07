import { describe, it, expect } from "vitest";
import { contactEmail, createBriefMailto, getProject, projects, socialLinks } from "@/lib/site-content";
describe("Portfolio navigation", () => {
  it("resolves every editable project slug", () => {
    for (const p of projects) expect(getProject(p.slug)?.name).toBe(p.name);
  });
  it("rejects unknown projects", () => {
    expect(getProject("missing")).toBeUndefined();
  });
});
describe("Contact handoff", () => {
  it("includes the real enquiry in an email draft instead of simulating delivery", () => {
    const link = createBriefMailto({
      name: "Sita",
      email: "sita@example.com",
      service: "Professional Trainings",
      message: "I want to learn React.",
    });
    expect(link.startsWith("mailto:codifytech.np@gmail.com?")).toBe(true);
    expect(decodeURIComponent(link)).toContain("Professional Trainings — Sita");
    expect(decodeURIComponent(link)).toContain("Email: sita@example.com");
    expect(decodeURIComponent(link)).toContain("I want to learn React.");
  });
});
describe("Contact destinations", () => {
  it("uses the official agency email", () => {
    expect(contactEmail).toBe("codifytech.np@gmail.com");
  });
  it.each([
    ["Facebook", "https://www.facebook.com/"],
    ["Instagram", "https://www.instagram.com/"],
    ["LinkedIn", "https://www.linkedin.com/"],
    ["TikTok", "https://www.tiktok.com/"],
  ])("opens %s's demo destination", (name, url) => {
    expect(socialLinks.find((link) => link.name === name)?.url).toBe(url);
  });
});
