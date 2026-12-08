import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statisticsGetStatisticsResponseSchema,
  type StatisticsGetStatisticsResponse,
} from "./statistics-get-statistics-response.js";

export type GetStatisticsResponse = {
  statistics?: StatisticsGetStatisticsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStatisticsResponseSchema: Schema<GetStatisticsResponse> = s.object<GetStatisticsResponse>(
  {
    statistics: s.optional(s.lazy(() => statisticsGetStatisticsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
