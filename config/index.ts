// config/index.ts

const config = {
  GOOGLE_MAPS_API_KEY: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
  GRAPHQL_HTTP_URL: process.env.NEXT_PUBLIC_GRAPHQL_HTTP_URL!,
  GRAPHQL_WS_URL: process.env.NEXT_PUBLIC_GRAPHQL_WS_URL!,
  APP_ENV: process.env.NEXT_PUBLIC_APP_ENV || "local",
};

export default config;