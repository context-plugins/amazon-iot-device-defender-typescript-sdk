import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  putAssetPropertyValueEntryInternalSchema,
  putAssetPropertyValueEntrySchema,
  type PutAssetPropertyValueEntry,
} from "./put-asset-property-value-entry.js";

export type IotSiteWise = {
  putAssetPropertyValueEntries: PutAssetPropertyValueEntry[];
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const iotSiteWiseProperties: s.Shape<IotSiteWise> = {
  putAssetPropertyValueEntries: s.array(s.lazy(() => putAssetPropertyValueEntryInternalSchema)),
  roleArn: s.string(),
};

export const iotSiteWiseInternalSchema: Schema<IotSiteWise> = s.object<IotSiteWise>(iotSiteWiseProperties, {
  additionalProperties: s.json(),
});

export const iotSiteWiseSchema: Schema<IotSiteWise> = s.lazySchema(() =>
  s.object<IotSiteWise>(
    {
      ...iotSiteWiseProperties,
      putAssetPropertyValueEntries: s
        .array(s.lazy(() => putAssetPropertyValueEntrySchema))
        .check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
