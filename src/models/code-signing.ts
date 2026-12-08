import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customCodeSigningCodeSigningSchema,
  type CustomCodeSigningCodeSigning,
} from "./custom-code-signing-code-signing.js";
import {
  startSigningJobParameterCodeSigningInternalSchema,
  startSigningJobParameterCodeSigningSchema,
  type StartSigningJobParameterCodeSigning,
} from "./start-signing-job-parameter-code-signing.js";

/** Describes the method to use when code signing a file. */
export type CodeSigning = {
  awsSignerJobId?: string;
  startSigningJobParameter?: StartSigningJobParameterCodeSigning;
  customCodeSigning?: CustomCodeSigningCodeSigning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const codeSigningProperties: s.Shape<CodeSigning> = {
  awsSignerJobId: s.optional(s.string()),
  startSigningJobParameter: s.optional(s.lazy(() => startSigningJobParameterCodeSigningInternalSchema)),
  customCodeSigning: s.optional(s.lazy(() => customCodeSigningCodeSigningSchema)),
};

export const codeSigningInternalSchema: Schema<CodeSigning> = s.object<CodeSigning>(codeSigningProperties, {
  additionalProperties: s.json(),
});

export const codeSigningSchema: Schema<CodeSigning> = s.lazySchema(() =>
  s.object<CodeSigning>(
    {
      ...codeSigningProperties,
      startSigningJobParameter: s.optional(s.lazy(() => startSigningJobParameterCodeSigningSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
