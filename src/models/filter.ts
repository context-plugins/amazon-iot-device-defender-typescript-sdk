import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Filter = {
  namedShadowNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const filterProperties: s.Shape<Filter> = {
  namedShadowNames: s.optional(s.array(s.string())),
};

export const filterInternalSchema: Schema<Filter> = s.object<Filter>(filterProperties, {
  additionalProperties: s.json(),
});

export const filterSchema: Schema<Filter> = s.lazySchema(() =>
  s.object<Filter>(
    {
      ...filterProperties,
      namedShadowNames: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9:_-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
