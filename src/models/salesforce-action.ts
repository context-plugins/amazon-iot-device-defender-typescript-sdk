import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes an action to write a message to a Salesforce IoT Cloud Input Stream. */
export type SalesforceAction = {
  token: string;
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const salesforceActionProperties: s.Shape<SalesforceAction> = {
  token: s.string(),
  url: s.string(),
};

export const salesforceActionInternalSchema: Schema<SalesforceAction> = s.object<SalesforceAction>(
  salesforceActionProperties,
  { additionalProperties: s.json() },
);

export const salesforceActionSchema: Schema<SalesforceAction> = s.lazySchema(() =>
  s.object<SalesforceAction>(
    {
      ...salesforceActionProperties,
      token: s.string().check(s.minLength(40)),
      url: s
        .string()
        .check(
          s.maxLength(2000),
          s.pattern(
            "https://ingestion-[a-zA-Z0-9]{1,12}\\.[a-zA-Z0-9]+\\.((sfdc-matrix\\.net)|(sfdcnow\\.com))/streams/\\w{1,20}/\\w{1,20}/event",
          ),
        ),
    },
    { additionalProperties: s.json() },
  ),
);
