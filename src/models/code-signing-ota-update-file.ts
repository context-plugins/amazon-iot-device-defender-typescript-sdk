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

export type CodeSigningOtaUpdateFile = {
  awsSignerJobId?: string;
  startSigningJobParameter?: StartSigningJobParameterCodeSigning;
  customCodeSigning?: CustomCodeSigningCodeSigning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const codeSigningOtaUpdateFileProperties: s.Shape<CodeSigningOtaUpdateFile> = {
  awsSignerJobId: s.optional(s.string()),
  startSigningJobParameter: s.optional(s.lazy(() => startSigningJobParameterCodeSigningInternalSchema)),
  customCodeSigning: s.optional(s.lazy(() => customCodeSigningCodeSigningSchema)),
};

export const codeSigningOtaUpdateFileInternalSchema: Schema<CodeSigningOtaUpdateFile> =
  s.object<CodeSigningOtaUpdateFile>(codeSigningOtaUpdateFileProperties, { additionalProperties: s.json() });

export const codeSigningOtaUpdateFileSchema: Schema<CodeSigningOtaUpdateFile> = s.lazySchema(() =>
  s.object<CodeSigningOtaUpdateFile>(
    {
      ...codeSigningOtaUpdateFileProperties,
      startSigningJobParameter: s.optional(s.lazy(() => startSigningJobParameterCodeSigningSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
