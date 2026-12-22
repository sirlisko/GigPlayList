import artists from "data/artists.json";
import { ArtistRef } from "types";

// Every group of this size in the list opens with a headliner. The home page
// links to the headliners and each artist to the ones that follow, so the
// whole list is two clicks from the home page.
export const GROUP_SIZE = 8;

export const ARTISTS: ArtistRef[] = artists;

export const featuredArtists = () =>
  ARTISTS.filter((_, index) => index % GROUP_SIZE === 0);

export const relatedArtists = (mbid?: string) => {
  const start = ARTISTS.findIndex((artist) => artist.mbid === mbid) + 1;
  return Array.from(
    { length: GROUP_SIZE },
    (_, offset) => ARTISTS[(start + offset) % ARTISTS.length],
  );
};
