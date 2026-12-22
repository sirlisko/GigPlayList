import { buildSitemap } from "./sitemap";

describe("buildSitemap", () => {
  it("lists every URL", () => {
    const xml = buildSitemap(["https://a.com/", "https://a.com/Muse"]);
    expect(xml.match(/<loc>/g)).toHaveLength(2);
    expect(xml).toContain("<url><loc>https://a.com/Muse</loc></url>");
  });

  it("escapes what encodeURIComponent leaves alone", () => {
    expect(buildSitemap(["https://a.com/Guns%20N'%20Roses"])).toContain(
      "Guns%20N&apos;%20Roses",
    );
  });
});
