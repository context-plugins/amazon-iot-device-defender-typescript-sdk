import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpUrlConfigurationInternalSchema,
  httpUrlConfigurationSchema,
  type HttpUrlConfiguration,
} from "./http-url-configuration.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

/** Configuration of the topic rule destination. */
export type DestinationConfiguration = {
  httpUrlConfiguration?: HttpUrlConfiguration;
  vpcConfiguration?: VpcConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const destinationConfigurationProperties: s.Shape<DestinationConfiguration> = {
  httpUrlConfiguration: s.optional(s.lazy(() => httpUrlConfigurationInternalSchema)),
  vpcConfiguration: s.optional(s.lazy(() => vpcConfigurationSchema)),
};

export const destinationConfigurationInternalSchema: Schema<DestinationConfiguration> =
  s.object<DestinationConfiguration>(destinationConfigurationProperties, { additionalProperties: s.json() });

export const destinationConfigurationSchema: Schema<DestinationConfiguration> = s.lazySchema(() =>
  s.object<DestinationConfiguration>(
    {
      ...destinationConfigurationProperties,
      httpUrlConfiguration: s.optional(s.lazy(() => httpUrlConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
