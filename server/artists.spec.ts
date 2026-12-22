import { ARTISTS, featuredArtists, relatedArtists } from "./artists";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

describe("artists", () => {
  it("lists every artist once, with a valid MusicBrainz id", () => {
    expect(new Set(ARTISTS.map(({ mbid }) => mbid)).size).toBe(ARTISTS.length);
    expect(ARTISTS.filter(({ mbid }) => !UUID.test(mbid))).toEqual([]);
  });

  it("never links an artist to itself", () => {
    ARTISTS.forEach((artist) =>
      expect(relatedArtists(artist.mbid)).not.toContainEqual(artist),
    );
  });

  it("reaches the whole list within two clicks of the home page", () => {
    const featured = featuredArtists();
    const reached = new Set(
      [
        ...featured,
        ...featured.flatMap(({ mbid }) => relatedArtists(mbid)),
      ].map(({ mbid }) => mbid),
    );
    expect(reached.size).toBe(ARTISTS.length);
  });

  it("still suggests artists on the page of one it doesn't list", () => {
    expect(relatedArtists("unlisted")).toEqual(relatedArtists());
    expect(relatedArtists()[0]).toEqual(ARTISTS[0]);
  });
});
