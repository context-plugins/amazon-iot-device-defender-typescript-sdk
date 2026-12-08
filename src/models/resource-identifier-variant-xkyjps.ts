import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  issuerCertificateIdentifierResourceIdentifierInternalSchema,
  issuerCertificateIdentifierResourceIdentifierSchema,
  type IssuerCertificateIdentifierResourceIdentifier,
} from "./issuer-certificate-identifier-resource-identifier.js";
import {
  policyVersionIdentifierResourceIdentifierInternalSchema,
  policyVersionIdentifierResourceIdentifierSchema,
  type PolicyVersionIdentifierResourceIdentifier,
} from "./policy-version-identifier-resource-identifier.js";

export type ResourceIdentifierVariantXkyjps = {
  deviceCertificateId?: string;
  caCertificateId?: string;
  cognitoIdentityPoolId?: string;
  clientId?: string;
  policyVersionIdentifier?: PolicyVersionIdentifierResourceIdentifier;
  account?: string;
  iamRoleArn?: string;
  roleAliasArn?: string;
  issuerCertificateIdentifier?: IssuerCertificateIdentifierResourceIdentifier;
  deviceCertificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resourceIdentifierVariantXkyjpsProperties: s.Shape<ResourceIdentifierVariantXkyjps> = {
  deviceCertificateId: s.optional(s.string()),
  caCertificateId: s.optional(s.string()),
  cognitoIdentityPoolId: s.optional(s.string()),
  clientId: s.optional(s.string()),
  policyVersionIdentifier: s.optional(s.lazy(() => policyVersionIdentifierResourceIdentifierInternalSchema)),
  account: s.optional(s.string()),
  iamRoleArn: s.optional(s.string()),
  roleAliasArn: s.optional(s.string()),
  issuerCertificateIdentifier: s.optional(
    s.lazy(() => issuerCertificateIdentifierResourceIdentifierInternalSchema),
  ),
  deviceCertificateArn: s.optional(s.string()),
};

export const resourceIdentifierVariantXkyjpsInternalSchema: Schema<ResourceIdentifierVariantXkyjps> =
  s.object<ResourceIdentifierVariantXkyjps>(resourceIdentifierVariantXkyjpsProperties, {
    additionalProperties: s.json(),
  });

export const resourceIdentifierVariantXkyjpsSchema: Schema<ResourceIdentifierVariantXkyjps> = s.lazySchema(
  () =>
    s.object<ResourceIdentifierVariantXkyjps>(
      {
        ...resourceIdentifierVariantXkyjpsProperties,
        deviceCertificateId: s.optional(
          s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
        ),
        caCertificateId: s.optional(
          s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
        ),
        policyVersionIdentifier: s.optional(s.lazy(() => policyVersionIdentifierResourceIdentifierSchema)),
        account: s.optional(s.string().check(s.minLength(12), s.maxLength(12), s.pattern("[0-9]+"))),
        iamRoleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
        roleAliasArn: s.optional(s.string().check(s.minLength(1), s.maxLength(2048))),
        issuerCertificateIdentifier: s.optional(
          s.lazy(() => issuerCertificateIdentifierResourceIdentifierSchema),
        ),
      },
      { additionalProperties: s.json() },
    ),
);
