import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationStartSigningJobParameterInternalSchema,
  destinationStartSigningJobParameterSchema,
  type DestinationStartSigningJobParameter,
} from "./destination-start-signing-job-parameter.js";
import {
  signingProfileParameterStartSigningJobParameterSchema,
  type SigningProfileParameterStartSigningJobParameter,
} from "./signing-profile-parameter-start-signing-job-parameter.js";

/** Information required to start a signing job. */
export type StartSigningJobParameter = {
  signingProfileParameter?: SigningProfileParameterStartSigningJobParameter;
  signingProfileName?: string;
  destination?: DestinationStartSigningJobParameter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const startSigningJobParameterProperties: s.Shape<StartSigningJobParameter> = {
  signingProfileParameter: s.optional(s.lazy(() => signingProfileParameterStartSigningJobParameterSchema)),
  signingProfileName: s.optional(s.string()),
  destination: s.optional(s.lazy(() => destinationStartSigningJobParameterInternalSchema)),
};

export const startSigningJobParameterInternalSchema: Schema<StartSigningJobParameter> =
  s.object<StartSigningJobParameter>(startSigningJobParameterProperties, { additionalProperties: s.json() });

export const startSigningJobParameterSchema: Schema<StartSigningJobParameter> = s.lazySchema(() =>
  s.object<StartSigningJobParameter>(
    {
      ...startSigningJobParameterProperties,
      destination: s.optional(s.lazy(() => destinationStartSigningJobParameterSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
