import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IotEvents = {
  inputName: string;
  messageId?: string;
  batchMode?: boolean;
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const iotEventsProperties: s.Shape<IotEvents> = {
  inputName: s.string(),
  messageId: s.optional(s.string()),
  batchMode: s.optional(s.boolean()),
  roleArn: s.string(),
};

export const iotEventsInternalSchema: Schema<IotEvents> = s.object<IotEvents>(iotEventsProperties, {
  additionalProperties: s.json(),
});

export const iotEventsSchema: Schema<IotEvents> = s.lazySchema(() =>
  s.object<IotEvents>(
    {
      ...iotEventsProperties,
      inputName: s.string().check(s.minLength(1), s.maxLength(128)),
      messageId: s.optional(s.string().check(s.maxLength(128))),
    },
    { additionalProperties: s.json() },
  ),
);
