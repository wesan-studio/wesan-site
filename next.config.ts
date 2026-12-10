import type { NextConfig } from "next";

/* Pages of products taken off the site. Unfinished games are temporary (they come back when they
   ship); the rest point at the closest page that still exists. */
const gone: [string, string][] = [
  ["/software/friday", "/software"],
  ["/software/notch", "/software"],
  ["/software/levios", "/software/levios-ai"],
  ["/newsroom/friday-v018", "/newsroom"],
  ["/newsroom/notch-public-beta", "/newsroom"],
  ["/studio/parcel-sorter", "/studio"],
  ["/studio/echo-chase", "/studio"],
  ["/studio/luma-worlds", "/studio"],
];

/* Pages folded into another or taken down for good: the old address goes to where its content lives now. */
const moved: [string, string][] = [
  ["/calendar", "/reports#dates"],
  ["/careers", "/about#careers"],
  ["/careers/:slug", "/about#careers"],
  ["/industries", "/about"],
  ["/newsroom/industries-announced", "/newsroom"],
  ["/newsroom/wesan-studio-forming", "/newsroom"],
  ["/research", "/newsroom"],
  ["/research/:slug", "/newsroom"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...gone.map(([source, destination]) => ({ source, destination, permanent: false })),
      ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default nextConfig;
