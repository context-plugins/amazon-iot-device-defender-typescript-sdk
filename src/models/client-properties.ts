import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ClientProperties = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string>;
};

export const clientPropertiesSchema: Schema<ClientProperties> = s.object<ClientProperties>(
  {},
  { additionalProperties: s.string() },
);
