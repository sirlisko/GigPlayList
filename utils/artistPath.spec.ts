import { artistNameFromPath, artistPath } from "./artistPath";

describe("artistPath", () => {
  it("joins the name and the MusicBrainz id", () => {
    expect(artistPath("Radiohead", "a74b1b7f")).toBe("/Radiohead/a74b1b7f");
  });

  it("leaves the id out when there is none", () => {
    expect(artistPath("Radiohead")).toBe("/Radiohead");
  });

  it("keeps a slash in the name inside its own segment", () => {
    expect(artistPath("AC/DC", "66c662b6")).toBe("/AC%2FDC/66c662b6");
  });
});

describe("artistNameFromPath", () => {
  it.each(["AC/DC", "Guns N’ Roses", "P!nk"])("reads %s back", (name) => {
    expect(artistNameFromPath(artistPath(name, "66c662b6"))).toBe(name);
  });

  it("ignores the query", () => {
    expect(artistNameFromPath("/Muse?order=played")).toBe("Muse");
  });

  it.each(["/", "/?a=1", "/auth?code=1"])("finds no artist in %s", (path) => {
    expect(artistNameFromPath(path)).toBeUndefined();
  });
});
