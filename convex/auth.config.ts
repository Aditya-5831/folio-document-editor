import { AuthConfig } from "convex/server";

export default {
  providers: [
    {
      domain: "https://loving-giraffe-1386.clerk.accounts.dev",
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
