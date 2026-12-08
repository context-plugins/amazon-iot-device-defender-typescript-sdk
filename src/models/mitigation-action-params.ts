import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addThingsToThingGroupParamsVariantHeqjjqInternalSchema,
  addThingsToThingGroupParamsVariantHeqjjqSchema,
  type AddThingsToThingGroupParamsVariantHeqjjq,
} from "./add-things-to-thing-group-params-variant-heqjjq.js";
import {
  enableIoTLoggingParamsVariantGknfiaInternalSchema,
  enableIoTLoggingParamsVariantGknfiaSchema,
  type EnableIoTLoggingParamsVariantGknfia,
} from "./enable-io-tlogging-params-variant-gknfia.js";
import {
  publishFindingToSnsParamsVariantStofzmInternalSchema,
  publishFindingToSnsParamsVariantStofzmSchema,
  type PublishFindingToSnsParamsVariantStofzm,
} from "./publish-finding-to-sns-params-variant-stofzm.js";
import {
  replaceDefaultPolicyVersionParamsVariantItpawtSchema,
  type ReplaceDefaultPolicyVersionParamsVariantItpawt,
} from "./replace-default-policy-version-params-variant-itpawt.js";
import {
  updateCaCertificateParamsVariantCtvkrfSchema,
  type UpdateCaCertificateParamsVariantCtvkrf,
} from "./update-ca-certificate-params-variant-ctvkrf.js";
import {
  updateDeviceCertificateParamsVariantLninyxSchema,
  type UpdateDeviceCertificateParamsVariantLninyx,
} from "./update-device-certificate-params-variant-lninyx.js";

/**
 * The set of parameters for this mitigation action. You can specify only one type of parameter (in
 * other words, you can apply only one action for each defined mitigation action).
 */
export type MitigationActionParams = {
  updateDeviceCertificateParams?: UpdateDeviceCertificateParamsVariantLninyx;
  updateCaCertificateParams?: UpdateCaCertificateParamsVariantCtvkrf;
  addThingsToThingGroupParams?: AddThingsToThingGroupParamsVariantHeqjjq;
  replaceDefaultPolicyVersionParams?: ReplaceDefaultPolicyVersionParamsVariantItpawt;
  enableIoTLoggingParams?: EnableIoTLoggingParamsVariantGknfia;
  publishFindingToSnsParams?: PublishFindingToSnsParamsVariantStofzm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mitigationActionParamsProperties: s.Shape<MitigationActionParams> = {
  updateDeviceCertificateParams: s.optional(s.lazy(() => updateDeviceCertificateParamsVariantLninyxSchema)),
  updateCaCertificateParams: s.optional(s.lazy(() => updateCaCertificateParamsVariantCtvkrfSchema)),
  addThingsToThingGroupParams: s.optional(
    s.lazy(() => addThingsToThingGroupParamsVariantHeqjjqInternalSchema),
  ),
  replaceDefaultPolicyVersionParams: s.optional(
    s.lazy(() => replaceDefaultPolicyVersionParamsVariantItpawtSchema),
  ),
  enableIoTLoggingParams: s.optional(s.lazy(() => enableIoTLoggingParamsVariantGknfiaInternalSchema)),
  publishFindingToSnsParams: s.optional(s.lazy(() => publishFindingToSnsParamsVariantStofzmInternalSchema)),
  _keysMap: {
    updateCaCertificateParams: "updateCACertificateParams",
  },
};

export const mitigationActionParamsInternalSchema: Schema<MitigationActionParams> =
  s.object<MitigationActionParams>(mitigationActionParamsProperties, { additionalProperties: s.json() });

export const mitigationActionParamsSchema: Schema<MitigationActionParams> = s.lazySchema(() =>
  s.object<MitigationActionParams>(
    {
      ...mitigationActionParamsProperties,
      addThingsToThingGroupParams: s.optional(s.lazy(() => addThingsToThingGroupParamsVariantHeqjjqSchema)),
      enableIoTLoggingParams: s.optional(s.lazy(() => enableIoTLoggingParamsVariantGknfiaSchema)),
      publishFindingToSnsParams: s.optional(s.lazy(() => publishFindingToSnsParamsVariantStofzmSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
