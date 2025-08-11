import { FormProvider } from "./contexts/FormContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import FormWizard from "./components/FormWizard/FormWizard";

export default function App() {
  return (
    <LanguageProvider>
      <FormProvider>
        <div className="min-h-screen bg-gray-50">
          <FormWizard />
        </div>
      </FormProvider>
    </LanguageProvider>
  );
}
