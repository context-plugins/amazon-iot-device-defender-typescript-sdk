import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type you define in a provisioning template. You can create a template with only one type. You
 * can't change the template type after its creation. The default value is
 * <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a
 * href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning
 * template</a>.
 */
export const TemplateTypeVariantNshkjs = {
  FleetProvisioning: "FLEET_PROVISIONING",
  Jitp: "JITP",
} as const;
export type TemplateTypeVariantNshkjs =
  | (typeof TemplateTypeVariantNshkjs)[keyof typeof TemplateTypeVariantNshkjs]
  | (string & {});

export const templateTypeVariantNshkjsSchema: EnumSchema<TemplateTypeVariantNshkjs> =
  s.enumOf<TemplateTypeVariantNshkjs>(TemplateTypeVariantNshkjs);
