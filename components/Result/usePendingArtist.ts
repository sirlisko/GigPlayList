import { useEffect, useState } from "react";
import { useRouter } from "next/router";

import { artistNameFromPath } from "utils/artistPath";

// Pages already built arrive sooner than this, and shouldn't flash a skeleton.
const SHOW_AFTER_MS = 250;

// The router stays on the old page until the new one's data arrives, which
// takes seconds for an artist nobody has opened today. This names the artist
// on the way, so the click gets an answer at once.
export const usePendingArtist = () => {
  const { events } = useRouter();
  const [pending, setPending] = useState<string>();

  useEffect(() => {
    let destination: string | undefined;
    let timer: ReturnType<typeof setTimeout>;

    const settle = () => {
      clearTimeout(timer);
      destination = undefined;
      setPending(undefined);
    };
    const start = (url: string, { shallow }: { shallow: boolean }) => {
      if (shallow) return;
      settle();
      destination = url;
      const artist = artistNameFromPath(url);
      if (!artist) return;
      timer = setTimeout(() => {
        setPending(artist);
        window.scrollTo(0, 0);
      }, SHOW_AFTER_MS);
    };
    // An abandoned visit can fail after the next one has started.
    const fail = (_error: unknown, url: string) => {
      if (url === destination) settle();
    };

    events.on("routeChangeStart", start);
    events.on("routeChangeComplete", settle);
    events.on("routeChangeError", fail);
    return () => {
      clearTimeout(timer);
      events.off("routeChangeStart", start);
      events.off("routeChangeComplete", settle);
      events.off("routeChangeError", fail);
    };
  }, [events]);

  return pending;
};
