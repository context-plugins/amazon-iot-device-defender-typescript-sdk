import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>The mode of the CA. </p> <p>All the device certificates that are registered using this CA will
 * be registered in the same mode as the CA. For more information about certificate mode for device
 * certificates, see <a
 * href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode">certificate
 * mode</a>.</p>
 */
export const CertificateModeVariantNwjuyc = {
  Default: "DEFAULT",
  SniOnly: "SNI_ONLY",
} as const;
export type CertificateModeVariantNwjuyc =
  | (typeof CertificateModeVariantNwjuyc)[keyof typeof CertificateModeVariantNwjuyc]
  | (string & {});

export const certificateModeVariantNwjuycSchema: EnumSchema<CertificateModeVariantNwjuyc> =
  s.enumOf<CertificateModeVariantNwjuyc>(CertificateModeVariantNwjuyc);
