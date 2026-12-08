import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the ListThingPrincipals operation. */
export type ListThingPrincipalsResponse = {
  principals?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThingPrincipalsResponseSchema: Schema<ListThingPrincipalsResponse> =
  s.object<ListThingPrincipalsResponse>(
    {
      principals: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
