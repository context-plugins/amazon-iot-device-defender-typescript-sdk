import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientPropertiesSchema, type ClientProperties } from "./client-properties.js";

export type Kafka = {
  destinationArn: string;
  topic: string;
  key?: string;
  partition?: string;
  clientProperties: ClientProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kafkaSchema: Schema<Kafka> = s.object<Kafka>(
  {
    destinationArn: s.string(),
    topic: s.string(),
    key: s.optional(s.string()),
    partition: s.optional(s.string()),
    clientProperties: clientPropertiesSchema,
  },
  { additionalProperties: s.json() },
);
