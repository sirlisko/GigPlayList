import { getArtistSetlistSummary } from "./artistSetlist";
import { getArtistSetlist } from "./apis/setlistFm";

jest.mock("./apis/setlistFm");
jest.mock("./apis/spotify", () => ({
  attachCoverOriginals: async (tracks: unknown) => tracks,
}));

const answerWith = (setlist: unknown[]) =>
  jest.mocked(getArtistSetlist).mockResolvedValue({ setlist });

describe("getArtistSetlistSummary", () => {
  it("says which artist setlist.fm matched, however the name was typed", async () => {
    answerWith([
      {
        artist: { name: "Radiohead", mbid: "a74b1b7f", url: "https://..." },
        eventDate: "12-12-2025",
        sets: { set: [{ song: [{ name: "Airbag" }] }] },
      },
    ]);
    const { artist } = await getArtistSetlistSummary("radiohead");
    expect(artist).toStrictEqual({ name: "Radiohead", mbid: "a74b1b7f" });
  });

  it("copes with an answer that has no setlists", async () => {
    answerWith([]);
    const { artist, totalSetLists } = await getArtistSetlistSummary("nobody");
    expect(artist).toBeUndefined();
    expect(totalSetLists).toBe(0);
  });
});
