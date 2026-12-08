import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailsMapInternalSchema, detailsMapSchema, type DetailsMap } from "./details-map.js";

export type StatusDetails = {
  detailsMap?: DetailsMap;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const statusDetailsProperties: s.Shape<StatusDetails> = {
  detailsMap: s.optional(s.lazy(() => detailsMapInternalSchema)),
};

export const statusDetailsInternalSchema: Schema<StatusDetails> = s.object<StatusDetails>(
  statusDetailsProperties,
  { additionalProperties: s.json() },
);

export const statusDetailsSchema: Schema<StatusDetails> = s.lazySchema(() =>
  s.object<StatusDetails>(
    {
      ...statusDetailsProperties,
      detailsMap: s.optional(s.lazy(() => detailsMapSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
