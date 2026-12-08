import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all
 * those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may
 * also be run on a thing when a change is detected in a target. For example, a job will run on a
 * thing when the thing is added to a target group, even after the job was completed by all things
 * originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of
 * snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the
 * group receive the job execution even after the job has been created.</p> </note>
 */
export const TargetSelectionVariantWqgwha = {
  Continuous: "CONTINUOUS",
  Snapshot: "SNAPSHOT",
} as const;
export type TargetSelectionVariantWqgwha =
  | (typeof TargetSelectionVariantWqgwha)[keyof typeof TargetSelectionVariantWqgwha]
  | (string & {});

export const targetSelectionVariantWqgwhaSchema: EnumSchema<TargetSelectionVariantWqgwha> =
  s.enumOf<TargetSelectionVariantWqgwha>(TargetSelectionVariantWqgwha);
