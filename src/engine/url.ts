/**
 * Content stores media as "/media/…". The app may be served from a sub-path
 * (GitHub Pages: /thrivkid/), so every file URL goes through here.
 */
export function assetUrl(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\//, "");
}
