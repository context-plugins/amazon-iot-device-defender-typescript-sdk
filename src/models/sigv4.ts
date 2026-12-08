import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Sigv4 = {
  signingRegion: string;
  serviceName: string;
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sigv4Schema: Schema<Sigv4> = s.object<Sigv4>(
  {
    signingRegion: s.string(),
    serviceName: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
