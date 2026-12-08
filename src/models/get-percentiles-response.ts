import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { percentPairInternalSchema, percentPairSchema, type PercentPair } from "./percent-pair.js";

export type GetPercentilesResponse = {
  percentiles?: PercentPair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getPercentilesResponseProperties: s.Shape<GetPercentilesResponse> = {
  percentiles: s.optional(s.array(s.lazy(() => percentPairInternalSchema))),
};

export const getPercentilesResponseInternalSchema: Schema<GetPercentilesResponse> =
  s.object<GetPercentilesResponse>(getPercentilesResponseProperties, { additionalProperties: s.json() });

export const getPercentilesResponseSchema: Schema<GetPercentilesResponse> = s.lazySchema(() =>
  s.object<GetPercentilesResponse>(
    {
      ...getPercentilesResponseProperties,
      percentiles: s.optional(s.array(s.lazy(() => percentPairSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
