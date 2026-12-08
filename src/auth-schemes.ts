import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly hmac: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    hmac: apiKeyHeaderAuth("hmac", {
      name: "Authorization",
      secret: options.hmac ?? environmentVariable("AMAZON_IOT_DEVICE_DEFENDER_HMAC"),
    }),
  };
}
