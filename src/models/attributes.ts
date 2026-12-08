import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Attributes = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string>;
};

const attributesProperties: s.Shape<Attributes> = {};

export const attributesInternalSchema: Schema<Attributes> = s.object<Attributes>(attributesProperties, {
  additionalProperties: s.string(),
});

export const attributesSchema: Schema<Attributes> = s.lazySchema(() =>
  s.object<Attributes>(attributesProperties, {
    additionalProperties: s.string().check(s.maxLength(800), s.pattern("[a-zA-Z0-9_.,@/:#-]*")),
  }),
);
