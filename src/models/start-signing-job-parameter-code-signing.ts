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

export type StartSigningJobParameterCodeSigning = {
  signingProfileParameter?: SigningProfileParameterStartSigningJobParameter;
  signingProfileName?: string;
  destination?: DestinationStartSigningJobParameter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const startSigningJobParameterCodeSigningProperties: s.Shape<StartSigningJobParameterCodeSigning> = {
  signingProfileParameter: s.optional(s.lazy(() => signingProfileParameterStartSigningJobParameterSchema)),
  signingProfileName: s.optional(s.string()),
  destination: s.optional(s.lazy(() => destinationStartSigningJobParameterInternalSchema)),
};

export const startSigningJobParameterCodeSigningInternalSchema: Schema<StartSigningJobParameterCodeSigning> =
  s.object<StartSigningJobParameterCodeSigning>(startSigningJobParameterCodeSigningProperties, {
    additionalProperties: s.json(),
  });

export const startSigningJobParameterCodeSigningSchema: Schema<StartSigningJobParameterCodeSigning> =
  s.lazySchema(() =>
    s.object<StartSigningJobParameterCodeSigning>(
      {
        ...startSigningJobParameterCodeSigningProperties,
        destination: s.optional(s.lazy(() => destinationStartSigningJobParameterSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
