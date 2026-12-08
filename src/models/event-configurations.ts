import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";

export type EventConfigurations = {
  enabled?: boolean;
  /** Configuration. */
  additionalProperties?: Record<string, Configuration>;
};

export const eventConfigurationsSchema: Schema<EventConfigurations> = s.object<EventConfigurations>(
  {
    enabled: s.optional(s.boolean()),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: configurationSchema },
);
