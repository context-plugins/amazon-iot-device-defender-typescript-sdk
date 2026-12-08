import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type DetailsMap = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string>;
};

const detailsMapProperties: s.Shape<DetailsMap> = {};

export const detailsMapInternalSchema: Schema<DetailsMap> = s.object<DetailsMap>(detailsMapProperties, {
  additionalProperties: s.string(),
});

export const detailsMapSchema: Schema<DetailsMap> = s.lazySchema(() =>
  s.object<DetailsMap>(detailsMapProperties, {
    additionalProperties: s.string().check(s.minLength(1), s.pattern("[^\\p{C}]+")),
  }),
);
