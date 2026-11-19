import type { NextConfig } from "next";

/* Pages of products taken off the site. Unfinished games are temporary (they come back when they
   ship); the rest point at the closest page that still exists. */
const gone: [string, string][] = [
  ["/software/friday", "/software"],
  ["/software/notch", "/software"],
  ["/software/levios", "/software/levios-ai"],
  ["/newsroom/friday-v018", "/newsroom"],
  ["/newsroom/notch-public-beta", "/newsroom"],
  ["/research/friday-competition", "/research"],
  ["/studio/parcel-sorter", "/studio"],
  ["/studio/echo-chase", "/studio"],
  ["/studio/luma-worlds", "/studio"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return gone.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
