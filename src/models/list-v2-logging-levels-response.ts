import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logTargetConfigurationSchema, type LogTargetConfiguration } from "./log-target-configuration.js";

export type ListV2LoggingLevelsResponse = {
  logTargetConfigurations?: LogTargetConfiguration[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listV2LoggingLevelsResponseSchema: Schema<ListV2LoggingLevelsResponse> =
  s.object<ListV2LoggingLevelsResponse>(
    {
      logTargetConfigurations: s.optional(s.array(s.lazy(() => logTargetConfigurationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
