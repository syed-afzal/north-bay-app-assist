import { useForm } from "../../contexts/FormContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { Label } from "../ui/Label";
import { Textarea } from "../ui/Textarea";
import AIAssistantButton from "../AiAssistButton";

interface SituationDescriptionStepProps {
  validationErrors: Record<string, string>;
  clearFieldError: (fieldName: string) => void;
}

export default function SituationDescriptionStep({
  validationErrors,
  clearFieldError,
}: SituationDescriptionStepProps) {
  const { state, dispatch } = useForm();
  const { t } = useLanguage();

  const updateFormData = (field: string, value: string) => {
    dispatch({
      type: "UPDATE_FORM_DATA",
      payload: { [field]: value },
    });
    clearFieldError(field);
  };

  const handleAIAssist = (field: string, suggestion: string) => {
    updateFormData(field, suggestion);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label
            htmlFor="currentFinancialSituation"
            className="text-sm font-medium"
          >
            {t("step3.currentFinancialSituation")} *
          </Label>
          <AIAssistantButton
            field="currentFinancialSituation"
            context={{
              employmentStatus: state.formData.employmentStatus,
              monthlyIncome: state.formData.monthlyIncome,
              dependents: state.formData.dependents,
              housingStatus: state.formData.housingStatus,
            }}
            onSuggestion={(suggestion) =>
              handleAIAssist("currentFinancialSituation", suggestion)
            }
          />
        </div>
        <Textarea
          id="currentFinancialSituation"
          placeholder={t("step3.currentFinancialSituation.placeholder")}
          value={state.formData.currentFinancialSituation}
          onChange={(e) =>
            updateFormData("currentFinancialSituation", e.target.value)
          }
          rows={4}
          required
          aria-required="true"
          className={
            validationErrors.currentFinancialSituation
              ? "border-red-500 focus:border-red-500"
              : ""
          }
        />
        {validationErrors.currentFinancialSituation && (
          <p className="text-sm text-red-600" role="alert">
            {validationErrors.currentFinancialSituation}
          </p>
        )}
        <p className="text-xs text-gray-500">
          {state.formData.currentFinancialSituation.length}/50{" "}
          {t("msg.min.chars")}
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label
            htmlFor="employmentCircumstances"
            className="text-sm font-medium"
          >
            {t("step3.employmentCircumstances")} *
          </Label>
          <AIAssistantButton
            field="employmentCircumstances"
            context={{
              employmentStatus: state.formData.employmentStatus,
              monthlyIncome: state.formData.monthlyIncome,
            }}
            onSuggestion={(suggestion) =>
              handleAIAssist("employmentCircumstances", suggestion)
            }
          />
        </div>
        <Textarea
          id="employmentCircumstances"
          placeholder={t("step3.employmentCircumstances.placeholder")}
          value={state.formData.employmentCircumstances}
          onChange={(e) =>
            updateFormData("employmentCircumstances", e.target.value)
          }
          rows={4}
          required
          aria-required="true"
          className={
            validationErrors.employmentCircumstances
              ? "border-red-500 focus:border-red-500"
              : ""
          }
        />
        {validationErrors.employmentCircumstances && (
          <p className="text-sm text-red-600" role="alert">
            {validationErrors.employmentCircumstances}
          </p>
        )}
        <p className="text-xs text-gray-500">
          {state.formData.employmentCircumstances.length}/50{" "}
          {t("msg.min.chars")}
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label htmlFor="reasonForApplying" className="text-sm font-medium">
            {t("step3.reasonForApplying")} *
          </Label>
          <AIAssistantButton
            field="reasonForApplying"
            context={{
              employmentStatus: state.formData.employmentStatus,
              monthlyIncome: state.formData.monthlyIncome,
              dependents: state.formData.dependents,
              housingStatus: state.formData.housingStatus,
              maritalStatus: state.formData.maritalStatus,
            }}
            onSuggestion={(suggestion) =>
              handleAIAssist("reasonForApplying", suggestion)
            }
          />
        </div>
        <Textarea
          id="reasonForApplying"
          placeholder={t("step3.reasonForApplying.placeholder")}
          value={state.formData.reasonForApplying}
          onChange={(e) => updateFormData("reasonForApplying", e.target.value)}
          rows={4}
          required
          aria-required="true"
          className={
            validationErrors.reasonForApplying
              ? "border-red-500 focus:border-red-500"
              : ""
          }
        />
        {validationErrors.reasonForApplying && (
          <p className="text-sm text-red-600" role="alert">
            {validationErrors.reasonForApplying}
          </p>
        )}
        <p className="text-xs text-gray-500">
          {state.formData.reasonForApplying.length}/50 {t("msg.min.chars")}
        </p>
      </div>
    </div>
  );
}
