import { useForm } from "../../contexts/FormContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { Input } from "../../components/ui/Input";
import { Label } from "../../components/ui/Label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/Select";

interface PersonalInfoStepProps {
  validationErrors: Record<string, string>;
  clearFieldError: (fieldName: string) => void;
}

export default function PersonalInfoStep({
  validationErrors,
  clearFieldError,
}: PersonalInfoStepProps) {
  const { state, dispatch } = useForm();
  const { t } = useLanguage();

  const updateFormData = (field: string, value: string) => {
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
          <Label htmlFor="name" className="text-sm font-medium">
            {t("step1.name")} *
          </Label>
          <Input
            id="name"
            value={state.formData.name}
            onChange={(e) => updateFormData("name", e.target.value)}
            required
            aria-required="true"
            className={
              validationErrors.name ? "border-red-500 focus:border-red-500" : ""
            }
          />
          {validationErrors.name && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="nationalId" className="text-sm font-medium">
            {t("step1.nationalId")} *
          </Label>
          <Input
            id="nationalId"
            value={state.formData.nationalId}
            onChange={(e) => updateFormData("nationalId", e.target.value)}
            required
            aria-required="true"
            className={
              validationErrors.nationalId
                ? "border-red-500 focus:border-red-500"
                : ""
            }
          />
          {validationErrors.nationalId && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.nationalId}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="dateOfBirth" className="text-sm font-medium">
            {t("step1.dateOfBirth")} *
          </Label>
          <Input
            id="dateOfBirth"
            type="date"
            value={state.formData.dateOfBirth}
            onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
            required
            aria-required="true"
            className={
              validationErrors.dateOfBirth
                ? "border-red-500 focus:border-red-500"
                : ""
            }
          />
          {validationErrors.dateOfBirth && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.dateOfBirth}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender" className="text-sm font-medium">
            {t("step1.gender")} *
          </Label>
          <Select
            value={state.formData.gender}
            onValueChange={(value) => updateFormData("gender", value)}
          >
            <SelectTrigger
              className={
                validationErrors.gender
                  ? "border-red-500 focus:border-red-500"
                  : ""
              }
            >
              <SelectValue placeholder={t("step1.gender")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">{t("step1.gender.male")}</SelectItem>
              <SelectItem value="female">{t("step1.gender.female")}</SelectItem>
              <SelectItem value="other">{t("step1.gender.other")}</SelectItem>
            </SelectContent>
          </Select>
          {validationErrors.gender && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.gender}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address" className="text-sm font-medium">
          {t("step1.address")} *
        </Label>
        <Input
          id="address"
          value={state.formData.address}
          onChange={(e) => updateFormData("address", e.target.value)}
          required
          aria-required="true"
          className={
            validationErrors.address
              ? "border-red-500 focus:border-red-500"
              : ""
          }
        />
        {validationErrors.address && (
          <p className="text-sm text-red-600" role="alert">
            {validationErrors.address}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="city" className="text-sm font-medium">
            {t("step1.city")} *
          </Label>
          <Input
            id="city"
            value={state.formData.city}
            onChange={(e) => updateFormData("city", e.target.value)}
            required
            aria-required="true"
            className={
              validationErrors.city ? "border-red-500 focus:border-red-500" : ""
            }
          />
          {validationErrors.city && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.city}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="state" className="text-sm font-medium">
            {t("step1.state")} *
          </Label>
          <Input
            id="state"
            value={state.formData.state}
            onChange={(e) => updateFormData("state", e.target.value)}
            required
            aria-required="true"
            className={
              validationErrors.state
                ? "border-red-500 focus:border-red-500"
                : ""
            }
          />
          {validationErrors.state && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.state}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="country" className="text-sm font-medium">
            {t("step1.country")} *
          </Label>
          <Input
            id="country"
            value={state.formData.country}
            onChange={(e) => updateFormData("country", e.target.value)}
            required
            aria-required="true"
            className={
              validationErrors.country
                ? "border-red-500 focus:border-red-500"
                : ""
            }
          />
          {validationErrors.country && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.country}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-medium">
            {t("step1.phone")} *
          </Label>
          <Input
            id="phone"
            type="tel"
            value={state.formData.phone}
            onChange={(e) => updateFormData("phone", e.target.value)}
            required
            aria-required="true"
            className={
              validationErrors.phone
                ? "border-red-500 focus:border-red-500"
                : ""
            }
          />
          {validationErrors.phone && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.phone}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium">
            {t("step1.email")} *
          </Label>
          <Input
            id="email"
            type="email"
            value={state.formData.email}
            onChange={(e) => updateFormData("email", e.target.value)}
            required
            aria-required="true"
            className={
              validationErrors.email
                ? "border-red-500 focus:border-red-500"
                : ""
            }
          />
          {validationErrors.email && (
            <p className="text-sm text-red-600" role="alert">
              {validationErrors.email}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
