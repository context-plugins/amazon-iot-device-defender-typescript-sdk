import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3DestinationDestinationInternalSchema,
  s3DestinationDestinationSchema,
  type S3DestinationDestination,
} from "./s3-destination-destination.js";

export type DestinationStartSigningJobParameter = {
  s3Destination?: S3DestinationDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const destinationStartSigningJobParameterProperties: s.Shape<DestinationStartSigningJobParameter> = {
  s3Destination: s.optional(s.lazy(() => s3DestinationDestinationInternalSchema)),
};

export const destinationStartSigningJobParameterInternalSchema: Schema<DestinationStartSigningJobParameter> =
  s.object<DestinationStartSigningJobParameter>(destinationStartSigningJobParameterProperties, {
    additionalProperties: s.json(),
  });

export const destinationStartSigningJobParameterSchema: Schema<DestinationStartSigningJobParameter> =
  s.lazySchema(() =>
    s.object<DestinationStartSigningJobParameter>(
      {
        ...destinationStartSigningJobParameterProperties,
        s3Destination: s.optional(s.lazy(() => s3DestinationDestinationSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
