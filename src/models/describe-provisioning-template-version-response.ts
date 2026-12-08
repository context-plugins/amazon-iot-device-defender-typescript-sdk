import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeProvisioningTemplateVersionResponse = {
  versionId?: number;
  creationDate?: Date;
  templateBody?: string;
  isDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeProvisioningTemplateVersionResponseProperties: s.Shape<DescribeProvisioningTemplateVersionResponse> =
  {
    versionId: s.optional(s.int()),
    creationDate: s.optional(s.dateTime()),
    templateBody: s.optional(s.string()),
    isDefaultVersion: s.optional(s.boolean()),
  };

export const describeProvisioningTemplateVersionResponseInternalSchema: Schema<DescribeProvisioningTemplateVersionResponse> =
  s.object<DescribeProvisioningTemplateVersionResponse>(
    describeProvisioningTemplateVersionResponseProperties,
    { additionalProperties: s.json() },
  );

export const describeProvisioningTemplateVersionResponseSchema: Schema<DescribeProvisioningTemplateVersionResponse> =
  s.lazySchema(() =>
    s.object<DescribeProvisioningTemplateVersionResponse>(
      {
        ...describeProvisioningTemplateVersionResponseProperties,
        templateBody: s.optional(
          s.string().check(s.minLength(0), s.maxLength(10240), s.pattern("[\\s\\S]*")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
