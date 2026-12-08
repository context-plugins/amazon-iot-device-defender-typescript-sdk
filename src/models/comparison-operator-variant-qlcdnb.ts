import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>The operator that relates the thing measured (<code>metric</code>) to the criteria (containing
 * a <code>value</code> or <code>statisticalThreshold</code>). Valid operators include:</p> <ul>
 * <li> <p> <code>string-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li>
 * <li> <p> <code>number-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li>
 * <li> <p> <code>ip-address-list</code>: <code>in-cidr-set</code> and <code>not-in-cidr-set</code>
 * </p> </li> <li> <p> <code>number</code>: <code>less-than</code>, <code>less-than-equals</code>,
 * <code>greater-than</code>, and <code>greater-than-equals</code> </p> </li> </ul>
 */
export const ComparisonOperatorVariantQlcdnb = {
  LessThan: "less-than",
  LessThanEquals: "less-than-equals",
  GreaterThan: "greater-than",
  GreaterThanEquals: "greater-than-equals",
  InCidrSet: "in-cidr-set",
  NotInCidrSet: "not-in-cidr-set",
  InPortSet: "in-port-set",
  NotInPortSet: "not-in-port-set",
  InSet: "in-set",
  NotInSet: "not-in-set",
} as const;
export type ComparisonOperatorVariantQlcdnb =
  | (typeof ComparisonOperatorVariantQlcdnb)[keyof typeof ComparisonOperatorVariantQlcdnb]
  | (string & {});

export const comparisonOperatorVariantQlcdnbSchema: EnumSchema<ComparisonOperatorVariantQlcdnb> =
  s.enumOf<ComparisonOperatorVariantQlcdnb>(ComparisonOperatorVariantQlcdnb);
