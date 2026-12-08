import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Provides additional filters for specific data sources. Named shadow is the only data source that
 * currently supports and requires a filter. To add named shadows to your fleet indexing
 * configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your
 * shadow names in <code>filter</code>.
 */
export type IndexingFilter = {
  namedShadowNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const indexingFilterProperties: s.Shape<IndexingFilter> = {
  namedShadowNames: s.optional(s.array(s.string())),
};

export const indexingFilterInternalSchema: Schema<IndexingFilter> = s.object<IndexingFilter>(
  indexingFilterProperties,
  { additionalProperties: s.json() },
);

export const indexingFilterSchema: Schema<IndexingFilter> = s.lazySchema(() =>
  s.object<IndexingFilter>(
    {
      ...indexingFilterProperties,
      namedShadowNames: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(64), s.pattern("[a-zA-Z0-9:_-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
