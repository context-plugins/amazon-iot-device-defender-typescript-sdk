import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";
import type { RegionAwsIoTAcceptCertificateTransferApi } from "./models/region-aws-io-taccept-certificate-transfer-api.js";
import type { Region } from "./models/region.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Amazon Signature authorization v4
   *
   * @remarks
   * Unset, it is read from `AMAZON_IOT_DEVICE_DEFENDER_HMAC`.
   */
  readonly hmac?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /** The AWS IoT multi-region endpoint */
    default?: {
      baseUrl?: string;
      /** The AWS region @default "us-east-1" */
      region?: Region;
    };
    /** The AWS IoT multi-region endpoint */
    secondary?: {
      baseUrl?: string;
      /** The AWS region @default "us-east-1" */
      region?: Region;
    };
    /** The AWS IoT multi-region endpoint */
    tertiary?: {
      baseUrl?: string;
      /** The AWS region @default "cn-north-1" */
      region?: RegionAwsIoTAcceptCertificateTransferApi;
    };
    /** The AWS IoT multi-region endpoint */
    quaternary?: {
      baseUrl?: string;
      /** The AWS region @default "cn-north-1" */
      region?: RegionAwsIoTAcceptCertificateTransferApi;
    };
  };
};
