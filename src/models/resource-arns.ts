import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ResourceArns = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string>;
};

export const resourceArnsSchema: Schema<ResourceArns> = s.object<ResourceArns>(
  {},
  { additionalProperties: s.string() },
);
