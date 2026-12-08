import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Headers = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string>;
};

const headersProperties: s.Shape<Headers> = {};

export const headersInternalSchema: Schema<Headers> = s.object<Headers>(headersProperties, {
  additionalProperties: s.string(),
});

export const headersSchema: Schema<Headers> = s.lazySchema(() =>
  s.object<Headers>(headersProperties, {
    additionalProperties: s.string().check(s.minLength(1), s.maxLength(8192), s.pattern("[\\s\\S]*")),
  }),
);
