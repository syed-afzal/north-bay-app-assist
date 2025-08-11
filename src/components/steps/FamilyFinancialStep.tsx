"use client";

import { useForm } from "../../contexts/FormContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { Input } from "../ui/Input";
import { Label } from "../ui/Label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/Select";

interface FamilyFinancialStepProps {
  validationErrors: Record<string, string>;
  clearFieldError: (fieldName: string) => void;
}

export default function FamilyFinancialStep({
  validationErrors,
  clearFieldError,
}: FamilyFinancialStepProps) {
  const { state, dispatch } = useForm();
  const { t } = useLanguage();

  const updateFormData = (field: string, value: string | number) => {
    dispatch({
      type: "UPDATE_FORM_DATA",
      payload: { [field]: value },
    });
    clearFieldError(field);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="maritalStatus" className="text-sm font-medium">
            {t("step2.maritalStatus")} *
          </Label>
          <Select
            value={state.formData.maritalStatus}
            onValueChange={(value) => updateFormData("maritalStatus", value)}
          >
            <SelectTrigger
              className={
                validationErrors.maritalStatus
                  ? "border-red-500 focus:border-red-500"
                  : ""
              }
            >
              <SelectValue placeholder={t("step2.maritalStatus")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single">
                {t("step2.marital.single")}
              </SelectItem>
              <SelectItem value="married">
                {t("step2.marital.married")}
              </SelectItem>
              <SelectItem value="divorced">
                {t("step2.marital.divorced")}
              </SelectItem>
              <SelectItem value="widowed">
                {t("step2.marital.widowed")}
              </SelectItem>
            </SelectContent>
          </Select>
          {validationErrors.maritalStatus && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.maritalStatus}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="dependents" className="text-sm font-medium">
            {t("step2.dependents")} *
          </Label>
          <Input
            id="dependents"
            type="number"
            min="0"
            value={state.formData.dependents}
            onChange={(e) =>
              updateFormData("dependents", Number.parseInt(e.target.value) || 0)
            }
            required
            aria-required="true"
            className={
              validationErrors.dependents
                ? "border-red-500 focus:border-red-500"
                : ""
            }
          />
          {validationErrors.dependents && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.dependents}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="employmentStatus" className="text-sm font-medium">
          {t("step2.employmentStatus")} *
        </Label>
        <Select
          value={state.formData.employmentStatus}
          onValueChange={(value) => updateFormData("employmentStatus", value)}
        >
          <SelectTrigger
            className={
              validationErrors.employmentStatus
                ? "border-red-500 focus:border-red-500"
                : ""
            }
          >
            <SelectValue placeholder={t("step2.employmentStatus")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="employed">
              {t("step2.employment.employed")}
            </SelectItem>
            <SelectItem value="unemployed">
              {t("step2.employment.unemployed")}
            </SelectItem>
            <SelectItem value="selfEmployed">
              {t("step2.employment.selfEmployed")}
            </SelectItem>
            <SelectItem value="retired">
              {t("step2.employment.retired")}
            </SelectItem>
            <SelectItem value="disabled">
              {t("step2.employment.disabled")}
            </SelectItem>
          </SelectContent>
        </Select>
        {validationErrors.employmentStatus && (
          <p className="text-sm text-red-600" role="alert">
            {validationErrors.employmentStatus}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="monthlyIncome" className="text-sm font-medium">
          {t("step2.monthlyIncome")} *
        </Label>
        <Input
          id="monthlyIncome"
          type="number"
          min="0"
          step="0.01"
          value={state.formData.monthlyIncome}
          onChange={(e) => updateFormData("monthlyIncome", e.target.value)}
          required
          aria-required="true"
          className={
            validationErrors.monthlyIncome
              ? "border-red-500 focus:border-red-500"
              : ""
          }
        />
        {validationErrors.monthlyIncome && (
          <p className="text-sm text-red-600" role="alert">
            {validationErrors.monthlyIncome}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="housingStatus" className="text-sm font-medium">
          {t("step2.housingStatus")} *
        </Label>
        <Select
          value={state.formData.housingStatus}
          onValueChange={(value) => updateFormData("housingStatus", value)}
        >
          <SelectTrigger
            className={
              validationErrors.housingStatus
                ? "border-red-500 focus:border-red-500"
                : ""
            }
          >
            <SelectValue placeholder={t("step2.housingStatus")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="owned">{t("step2.housing.owned")}</SelectItem>
            <SelectItem value="rented">{t("step2.housing.rented")}</SelectItem>
            <SelectItem value="homeless">
              {t("step2.housing.homeless")}
            </SelectItem>
            <SelectItem value="temporary">
              {t("step2.housing.temporary")}
            </SelectItem>
          </SelectContent>
        </Select>
        {validationErrors.housingStatus && (
          <p className="text-sm text-red-600" role="alert">
            {validationErrors.housingStatus}
          </p>
        )}
      </div>
    </div>
  );
}
