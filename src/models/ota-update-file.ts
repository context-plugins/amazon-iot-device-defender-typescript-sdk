import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesInternalSchema, attributesSchema, type Attributes } from "./attributes.js";
import {
  codeSigningOtaUpdateFileInternalSchema,
  codeSigningOtaUpdateFileSchema,
  type CodeSigningOtaUpdateFile,
} from "./code-signing-ota-update-file.js";
import {
  fileLocationOtaUpdateFileInternalSchema,
  fileLocationOtaUpdateFileSchema,
  type FileLocationOtaUpdateFile,
} from "./file-location-ota-update-file.js";

/** Describes a file to be associated with an OTA update. */
export type OtaUpdateFile = {
  fileName?: string;
  fileType?: number;
  fileVersion?: string;
  fileLocation?: FileLocationOtaUpdateFile;
  codeSigning?: CodeSigningOtaUpdateFile;
  attributes?: Attributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const otaUpdateFileProperties: s.Shape<OtaUpdateFile> = {
  fileName: s.optional(s.string()),
  fileType: s.optional(s.int()),
  fileVersion: s.optional(s.string()),
  fileLocation: s.optional(s.lazy(() => fileLocationOtaUpdateFileInternalSchema)),
  codeSigning: s.optional(s.lazy(() => codeSigningOtaUpdateFileInternalSchema)),
  attributes: s.optional(s.lazy(() => attributesInternalSchema)),
};

export const otaUpdateFileInternalSchema: Schema<OtaUpdateFile> = s.object<OtaUpdateFile>(
  otaUpdateFileProperties,
  { additionalProperties: s.json() },
);

export const otaUpdateFileSchema: Schema<OtaUpdateFile> = s.lazySchema(() =>
  s.object<OtaUpdateFile>(
    {
      ...otaUpdateFileProperties,
      fileType: s.optional(s.int().check(s.gte(0), s.lte(255))),
      fileLocation: s.optional(s.lazy(() => fileLocationOtaUpdateFileSchema)),
      codeSigning: s.optional(s.lazy(() => codeSigningOtaUpdateFileSchema)),
      attributes: s.optional(s.lazy(() => attributesSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
