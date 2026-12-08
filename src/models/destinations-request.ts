import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationInternalSchema,
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";

export type DestinationsRequest = {
  /** Configuration of the topic rule destination. */
  destinationConfiguration: DestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const destinationsRequestProperties: s.Shape<DestinationsRequest> = {
  destinationConfiguration: destinationConfigurationInternalSchema,
};

export const destinationsRequestInternalSchema: Schema<DestinationsRequest> = s.object<DestinationsRequest>(
  destinationsRequestProperties,
  { additionalProperties: s.json() },
);

export const destinationsRequestSchema: Schema<DestinationsRequest> = s.lazySchema(() =>
  s.object<DestinationsRequest>(
    {
      ...destinationsRequestProperties,
      destinationConfiguration: destinationConfigurationSchema,
    },
    { additionalProperties: s.json() },
  ),
);
