import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateModeCacertificateRequestSchema,
  type CertificateModeCacertificateRequest,
} from "./certificate-mode-cacertificate-request.js";
import {
  registrationConfigInternalSchema,
  registrationConfigSchema,
  type RegistrationConfig,
} from "./registration-config.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type CacertificateRequestRegisterCaCertificate = {
  /** The PEM of a certificate. */
  caCertificate: string;
  /** The PEM of a certificate. */
  verificationCertificate?: string;
  /** The registration configuration. */
  registrationConfig?: RegistrationConfig;
  /**
   * <p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request
   * parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line
   * parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the
   * cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>
   */
  tags?: Tag[];
  /**
   * Describes the certificate mode in which the Certificate Authority (CA) will be registered. If
   * the <code>verificationCertificate</code> field is not provided, set
   * <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the
   * <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be
   * <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to
   * <code>DEFAULT</code>. All the device certificates that are registered using this CA will be
   * registered in the same certificate mode as the CA. For more information about certificate mode
   * for device certificates, see <a
   * href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode">
   * certificate mode</a>.
   */
  certificateMode?: CertificateModeCacertificateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cacertificateRequestRegisterCaCertificateProperties: s.Shape<CacertificateRequestRegisterCaCertificate> =
  {
    caCertificate: s.string(),
    verificationCertificate: s.optional(s.string()),
    registrationConfig: s.optional(s.lazy(() => registrationConfigInternalSchema)),
    tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
    certificateMode: s.optional(s.lazy(() => certificateModeCacertificateRequestSchema)),
  };

export const cacertificateRequestRegisterCaCertificateInternalSchema: Schema<CacertificateRequestRegisterCaCertificate> =
  s.object<CacertificateRequestRegisterCaCertificate>(cacertificateRequestRegisterCaCertificateProperties, {
    additionalProperties: s.json(),
  });

export const cacertificateRequestRegisterCaCertificateSchema: Schema<CacertificateRequestRegisterCaCertificate> =
  s.lazySchema(() =>
    s.object<CacertificateRequestRegisterCaCertificate>(
      {
        ...cacertificateRequestRegisterCaCertificateProperties,
        caCertificate: s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
        verificationCertificate: s.optional(
          s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
        ),
        registrationConfig: s.optional(s.lazy(() => registrationConfigSchema)),
        tags: s.optional(s.array(s.lazy(() => tagSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
