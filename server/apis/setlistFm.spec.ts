import { AxiosError, AxiosResponse } from "axios";

import { ArtistNotFoundError, isArtistNotFound } from "./setlistFm";

const upstreamError = (status: number) =>
  new AxiosError("failed", undefined, undefined, undefined, {
    status,
  } as AxiosResponse);

describe("isArtistNotFound", () => {
  it("is true when setlist.fm answers 404", () => {
    expect(isArtistNotFound(upstreamError(404))).toBe(true);
  });

  it("is true when the search matches no artist", () => {
    expect(isArtistNotFound(new ArtistNotFoundError("Nobody"))).toBe(true);
  });

  it.each([429, 500, 503])("is false when setlist.fm answers %i", (status) => {
    expect(isArtistNotFound(upstreamError(status))).toBe(false);
  });

  it("is false when there is no answer at all", () => {
    expect(isArtistNotFound(new AxiosError("timeout"))).toBe(false);
  });
});
