import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  putAssetPropertyValueEntryInternalSchema,
  putAssetPropertyValueEntrySchema,
  type PutAssetPropertyValueEntry,
} from "./put-asset-property-value-entry.js";

/**
 * Describes an action to send data from an MQTT message that triggered the rule to IoT SiteWise
 * asset properties.
 */
export type IotSiteWiseAction = {
  putAssetPropertyValueEntries: PutAssetPropertyValueEntry[];
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const iotSiteWiseActionProperties: s.Shape<IotSiteWiseAction> = {
  putAssetPropertyValueEntries: s.array(s.lazy(() => putAssetPropertyValueEntryInternalSchema)),
  roleArn: s.string(),
};

export const iotSiteWiseActionInternalSchema: Schema<IotSiteWiseAction> = s.object<IotSiteWiseAction>(
  iotSiteWiseActionProperties,
  { additionalProperties: s.json() },
);

export const iotSiteWiseActionSchema: Schema<IotSiteWiseAction> = s.lazySchema(() =>
  s.object<IotSiteWiseAction>(
    {
      ...iotSiteWiseActionProperties,
      putAssetPropertyValueEntries: s
        .array(s.lazy(() => putAssetPropertyValueEntrySchema))
        .check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
