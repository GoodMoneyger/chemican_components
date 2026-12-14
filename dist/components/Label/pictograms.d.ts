import { FieldValue } from './spec-types';
export type GhsPictogram = NonNullable<FieldValue['pictograms']>[number];
export declare const GHS_PICTOGRAMS: Record<GhsPictogram, string>;
