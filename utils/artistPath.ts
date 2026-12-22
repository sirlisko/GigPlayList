export const artistPath = (name: string, mbid?: string) =>
  `/${[name, mbid]
    .filter((part): part is string => Boolean(part))
    .map(encodeURIComponent)
    .join("/")}`;

const OTHER_PAGES = ["", "auth"];

export const artistNameFromPath = (path: string) => {
  const [, name] = path.split(/[?#]/)[0].split("/");
  return OTHER_PAGES.includes(name) ? undefined : decodeURIComponent(name);
};
