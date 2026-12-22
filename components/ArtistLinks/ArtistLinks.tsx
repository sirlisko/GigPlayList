import React from "react";
import Link from "next/link";
import classNames from "classnames";

import { ArtistRef } from "types";
import { artistPath } from "utils/artistPath";

interface ArtistLinksProps {
  title: string;
  artists: ArtistRef[];
  className?: string;
}

const ArtistLinks = ({ title, artists, className }: ArtistLinksProps) => (
  <nav
    aria-labelledby="artist-links"
    className={classNames("w-full", className)}
  >
    <h2 id="artist-links" className="text-lg font-semibold">
      {title}
    </h2>
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
      {artists.map(({ name, mbid }) => (
        <li key={mbid}>
          {/* Prefetching would build every page in view, and each build
              spends setlist.fm's daily allowance. */}
          <Link
            href={artistPath(name, mbid)}
            prefetch={false}
            className="text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
          >
            {name}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

export default ArtistLinks;
