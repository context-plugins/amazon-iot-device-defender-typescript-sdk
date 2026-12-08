import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3DestinationDestinationInternalSchema,
  s3DestinationDestinationSchema,
  type S3DestinationDestination,
} from "./s3-destination-destination.js";

/** Describes the location of the updated firmware. */
export type Destination = {
  s3Destination?: S3DestinationDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const destinationProperties: s.Shape<Destination> = {
  s3Destination: s.optional(s.lazy(() => s3DestinationDestinationInternalSchema)),
};

export const destinationInternalSchema: Schema<Destination> = s.object<Destination>(destinationProperties, {
  additionalProperties: s.json(),
});

export const destinationSchema: Schema<Destination> = s.lazySchema(() =>
  s.object<Destination>(
    {
      ...destinationProperties,
      s3Destination: s.optional(s.lazy(() => s3DestinationDestinationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
