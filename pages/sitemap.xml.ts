import type { GetServerSideProps } from "next";

import { SITE_URL } from "components/Head/Head";
import { ARTISTS } from "server/artists";
import { artistPath } from "utils/artistPath";
import { buildSitemap } from "utils/sitemap";

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400");
  res.end(
    buildSitemap([
      `${SITE_URL}/`,
      ...ARTISTS.map(
        ({ name, mbid }) => `${SITE_URL}${artistPath(name, mbid)}`,
      ),
    ]),
  );
  return { props: {} };
};

const Sitemap = () => null;

export default Sitemap;
