// utils/formValidation.ts
export type ValidatorFn = (value: any) => string | null;

export const createRequired =
  (msg: string): ValidatorFn =>
  (value) =>
    !value?.toString().trim() ? msg : null;

export const createEmail =
  (requiredMsg: string, invalidMsg: string): ValidatorFn =>
  (value) =>
    !value?.trim()
      ? requiredMsg
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? invalidMsg
        : null;

export const createMinLength =
  (min: number, msg: string): ValidatorFn =>
  (value) =>
    value?.trim().length < min ? msg : null;

export const createNumber =
  (requiredMsg: string, invalidMsg: string): ValidatorFn =>
  (value) =>
    !value?.trim()
      ? requiredMsg
      : isNaN(Number(value)) || Number(value) < 0
        ? invalidMsg
        : null;
