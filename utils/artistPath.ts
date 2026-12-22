export const artistPath = (name: string, mbid?: string) =>
  `/${[name, mbid]
    .filter((part): part is string => Boolean(part))
    .map(encodeURIComponent)
    .join("/")}`;
