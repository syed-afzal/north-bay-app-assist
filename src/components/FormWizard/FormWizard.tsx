import { CheckCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "../../contexts/FormContext";
import { useLanguage } from "../../contexts/LanguageContext";
import ProgressBar from "../ProgressBar";
import LanguageToggle from "../LanguageToggle";
import PersonalInfoStep from "../steps/PersonalInfoStep";
import FamilyFinancialStep from "../steps/FamilyFinancialStep";
import SituationDescriptionStep from "../steps/SituatioDescriptionStep";
import { Button } from "../ui/Button/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { getValidationRules } from "../FormWizard/FormWizardSchema";

export default function FormWizard() {
  const { state, dispatch } = useForm();
  const { t, language } = useLanguage();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});

  type StepNumber = 1 | 2 | 3;

  const validateStep = (step: StepNumber) => {
    const rules = getValidationRules(t)[step];
    const errors: Record<string, string> = {};

    for (const [field, validateFn] of Object.entries(rules)) {
      const error = validateFn(
        state.formData[field as keyof typeof state.formData]
      );
      if (error) errors[field] = error;
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const clearFieldError = (fieldName: string) => {
    if (validationErrors[fieldName]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  const totalSteps = 3;

  const handleNext = () => {
    if (validateStep(state.currentStep)) {
      if (state.currentStep < totalSteps) {
        dispatch({ type: "SET_STEP", payload: state.currentStep + 1 });
      }
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(state.currentStep)) {
      return;
    }

    dispatch({ type: "SET_SUBMITTING", payload: true });

    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Clear form data from localStorage
      localStorage.removeItem("social-support-form");

      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      dispatch({ type: "SET_SUBMITTING", payload: false });
    }
  };

  const handlePrevious = () => {
    if (state.currentStep > 1) {
      dispatch({ type: "SET_STEP", payload: state.currentStep - 1 });
    }
  };

  const renderStep = () => {
    switch (state.currentStep) {
      case 1:
        return (
          <PersonalInfoStep
            validationErrors={validationErrors}
            clearFieldError={clearFieldError}
          />
        );
      case 2:
        return (
          <FamilyFinancialStep
            validationErrors={validationErrors}
            clearFieldError={clearFieldError}
          />
        );
      case 3:
        return (
          <SituationDescriptionStep
            validationErrors={validationErrors}
            clearFieldError={clearFieldError}
          />
        );
      default:
        return (
          <PersonalInfoStep
            validationErrors={validationErrors}
            clearFieldError={clearFieldError}
          />
        );
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-700 mb-2">
              {t("msg.success")}
            </h2>
            <p className="text-gray-600">
              Your application has been submitted and will be reviewed by our
              team.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{t("nav.title")}</h1>
          <LanguageToggle />
        </div>

        {/* Progress Bar */}
        <ProgressBar currentStep={state.currentStep} totalSteps={totalSteps} />

        {/* Form Content */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-xl">
              {t(`step${state.currentStep}.title`)}
            </CardTitle>
          </CardHeader>
          <CardContent>{renderStep()}</CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div
          className={`flex justify-between mt-8 ${language === "ar" ? "flex-row-reverse" : ""}`}
        >
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={state.currentStep === 1}
            className={language === "ar" ? "ml-auto" : ""}
          >
            {t("btn.previous")}
          </Button>

          {state.currentStep === totalSteps ? (
            <Button
              onClick={handleSubmit}
              disabled={state.isSubmitting}
              className={language === "ar" ? "mr-auto" : ""}
            >
              {state.isSubmitting ? t("msg.submitting") : t("btn.submit")}
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className={language === "ar" ? "mr-auto" : ""}
            >
              {t("btn.next")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
