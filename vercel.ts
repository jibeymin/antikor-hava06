import { routes, type VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  framework: "nextjs",
  headers: [
    routes.cacheControl("/api/weather", {
      public: true,
      sMaxAge: "1 hour",
      staleWhileRevalidate: "10 minutes",
    }),
  ],
};
