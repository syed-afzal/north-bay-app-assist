// formSchemas.ts
import {
  createRequired,
  createEmail,
  createNumber,
  createMinLength,
} from "../../utils/formValidations";

export const getValidationRules = (t: (key: string) => string) => ({
  1: {
    name: createRequired(t("msg.required")),
    nationalId: createRequired(t("msg.required")),
    dateOfBirth: createRequired(t("msg.required")),
    gender: createRequired(t("msg.required")),
    address: createRequired(t("msg.required")),
    city: createRequired(t("msg.required")),
    state: createRequired(t("msg.required")),
    country: createRequired(t("msg.required")),
    phone: createRequired(t("msg.required")),
    email: createEmail(t("msg.required"), t("msg.email.invalid")),
  },
  2: {
    maritalStatus: createRequired(t("msg.required")),
    employmentStatus: createRequired(t("msg.required")),
    monthlyIncome: createNumber(t("msg.required"), t("msg.invalid.number")),
    housingStatus: createRequired(t("msg.required")),
  },
  3: {
    currentFinancialSituation: (v) =>
      createRequired(t("msg.required"))(v) ||
      createMinLength(50, t("msg.min.length"))(v),
    employmentCircumstances: (v) =>
      createRequired(t("msg.required"))(v) ||
      createMinLength(50, t("msg.min.length"))(v),
    reasonForApplying: (v) =>
      createRequired(t("msg.required"))(v) ||
      createMinLength(50, t("msg.min.length"))(v),
  },
});
