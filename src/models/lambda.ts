import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Lambda = {
  functionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaSchema: Schema<Lambda> = s.object<Lambda>(
  {
    functionArn: s.string(),
  },
  { additionalProperties: s.json() },
);
