import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sigv4Schema, type Sigv4 } from "./sigv4.js";

/** The authorization method used to send messages. */
export type HttpAuthorization = {
  sigv4?: Sigv4;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpAuthorizationSchema: Schema<HttpAuthorization> = s.object<HttpAuthorization>(
  {
    sigv4: s.optional(s.lazy(() => sigv4Schema)),
  },
  { additionalProperties: s.json() },
);
