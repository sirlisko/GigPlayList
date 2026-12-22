import axios, { HttpStatusCode } from "axios";

const DOMAIN = "https://api.setlist.fm";
const ARTIST_PATH = "/rest/1.0/search/artists?sort=relevance&artistName=";
const SETLIST_PATH = "/rest/1.0/search/setlists?artistMbid=";

const headers = {
  Accept: "application/json",
  "x-api-key": process.env.SETLISTFMAPIKEY as string,
};

export class ArtistNotFoundError extends Error {}

// setlist.fm also answers 404 for an artist without setlists. Anything else
// (rate limit, timeout) says nothing about whether the artist exists.
export const isArtistNotFound = (error: unknown) =>
  error instanceof ArtistNotFoundError ||
  (axios.isAxiosError(error) &&
    error.response?.status === HttpStatusCode.NotFound);

export const getArtistSetlist = async (
  artistName?: string,
  artistId?: string,
) => {
  if (artistId) {
    const { data } = await axios(`${DOMAIN}${SETLIST_PATH}${artistId}`, {
      headers,
    });
    return data;
  }
  if (artistName) {
    const { data: artistData } = await axios(
      `${DOMAIN}${ARTIST_PATH}${encodeURIComponent(artistName)}`,
      {
        headers,
      },
    );
    const mbid = artistData?.artist?.[0]?.mbid;
    if (!mbid) {
      throw new ArtistNotFoundError(
        `No artist found on SetList.fm for "${artistName}"`,
      );
    }
    const { data } = await axios(`${DOMAIN}${SETLIST_PATH}${mbid}`, {
      headers,
    });
    return data;
  }
  throw new Error("No artist name or id provided");
};
