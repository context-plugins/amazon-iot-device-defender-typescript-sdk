import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Sends an input to an IoT Events detector. */
export type IotEventsAction = {
  inputName: string;
  messageId?: string;
  batchMode?: boolean;
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const iotEventsActionProperties: s.Shape<IotEventsAction> = {
  inputName: s.string(),
  messageId: s.optional(s.string()),
  batchMode: s.optional(s.boolean()),
  roleArn: s.string(),
};

export const iotEventsActionInternalSchema: Schema<IotEventsAction> = s.object<IotEventsAction>(
  iotEventsActionProperties,
  { additionalProperties: s.json() },
);

export const iotEventsActionSchema: Schema<IotEventsAction> = s.lazySchema(() =>
  s.object<IotEventsAction>(
    {
      ...iotEventsActionProperties,
      inputName: s.string().check(s.minLength(1), s.maxLength(128)),
      messageId: s.optional(s.string().check(s.maxLength(128))),
    },
    { additionalProperties: s.json() },
  ),
);
