import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributePayloadInternalSchema,
  attributePayloadSchema,
  type AttributePayload,
} from "./attribute-payload.js";

export type ThingsRequestUpdateThing = {
  /** The name of the thing type. */
  thingTypeName?: string;
  /** The attribute payload. */
  attributePayload?: AttributePayload;
  /**
   * The expected version of the thing record in the registry. If the version of the record in the
   * registry does not match the expected version specified in the request, the
   * <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.
   */
  expectedVersion?: number;
  /** Remove a thing type association. If <b>true</b>, the association is removed. */
  removeThingType?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingsRequestUpdateThingProperties: s.Shape<ThingsRequestUpdateThing> = {
  thingTypeName: s.optional(s.string()),
  attributePayload: s.optional(s.lazy(() => attributePayloadInternalSchema)),
  expectedVersion: s.optional(s.int()),
  removeThingType: s.optional(s.boolean()),
};

export const thingsRequestUpdateThingInternalSchema: Schema<ThingsRequestUpdateThing> =
  s.object<ThingsRequestUpdateThing>(thingsRequestUpdateThingProperties, { additionalProperties: s.json() });

export const thingsRequestUpdateThingSchema: Schema<ThingsRequestUpdateThing> = s.lazySchema(() =>
  s.object<ThingsRequestUpdateThing>(
    {
      ...thingsRequestUpdateThingProperties,
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      attributePayload: s.optional(s.lazy(() => attributePayloadSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
