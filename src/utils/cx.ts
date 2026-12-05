export type ClassValue = string | false | null | undefined;

/** Join class names, dropping falsy values. */
export const cx = (...values: ClassValue[]): string => values.filter(Boolean).join(' ');
