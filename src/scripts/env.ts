export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
export const saveData = !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData;

/** Preview loops are skipped for people who asked for less motion or less data. */
export const allowPreviews = !reducedMotion && !saveData;
