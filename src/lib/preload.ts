// Downloads every picture the site shows, so that nothing pops in late while
// scrolling or when moving between pages.
const pictures = import.meta.glob<string>(
  ["../assets/*.webp", "!../assets/flourish.webp", "!../assets/cabinet-door-pull.webp"],
  { eager: true, query: "?url", import: "default" },
);

export function preloadPictures() {
  return Promise.all(
    Object.values(pictures).map((url) => {
      const image = new Image();
      image.src = url;
      return image.decode().catch(() => undefined);
    }),
  );
}
