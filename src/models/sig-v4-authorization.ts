import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * For more information, see <a
 * href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4
 * signing process</a>.
 */
export type SigV4Authorization = {
  signingRegion: string;
  serviceName: string;
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sigV4AuthorizationSchema: Schema<SigV4Authorization> = s.object<SigV4Authorization>(
  {
    signingRegion: s.string(),
    serviceName: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
