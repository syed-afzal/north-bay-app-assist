import { useState } from "react";
import { Button } from "./ui/Button/Button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/Dialog";
import { useLanguage } from "../contexts/LanguageContext";
import { Sparkles, Loader2, AlertCircle } from "lucide-react";
import { Textarea } from "./ui/Textarea";
import { generateSuggestion } from "../services/openApiService";

interface AIAssistantButtonProps {
  field: string;
  context: Record<string, any>;
  onSuggestion: (suggestion: string) => void;
}

export default function AIAssistantButton({
  field,
  context,
  onSuggestion,
}: AIAssistantButtonProps) {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [error, setError] = useState("");

  const handleGenerateSuggestion = async () => {
    setIsGenerating(true);
    setError("");
    setSuggestion("");

    try {
      const generatedText = await generateSuggestion(field, context, language);
      setSuggestion(generatedText);
    } catch (error: any) {
      console.error("AI assistance error:", error);

      // Provide user-friendly error messages
      let errorMessage = t("ai.error");

      if (error.message?.includes("401")) {
        errorMessage =
          language === "ar"
            ? "خطأ في المصادقة. يرجى التحقق من مفتاح API."
            : "Authentication error. Please check the API key.";
      } else if (error.message?.includes("429")) {
        errorMessage =
          language === "ar"
            ? "تم تجاوز حد الاستخدام. يرجى المحاولة لاحقاً."
            : "Rate limit exceeded. Please try again later.";
      } else if (
        error.message?.includes("network") ||
        error.message?.includes("fetch")
      ) {
        errorMessage =
          language === "ar"
            ? "خطأ في الاتصال. يرجى التحقق من اتصال الإنترنت."
            : "Network error. Please check your internet connection.";
      }

      setError(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    setSuggestion("");
    setError("");
    handleGenerateSuggestion();
  };

  const handleAccept = () => {
    onSuggestion(suggestion);
    setIsOpen(false);
  };

  const handleEdit = () => {
    // User can edit the suggestion directly in the textarea
  };

  const handleDiscard = () => {
    setIsOpen(false);
  };

  const handleRetry = () => {
    handleGenerateSuggestion();
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleOpen}
        className="flex items-center gap-2 bg-transparent"
        disabled={isGenerating}
      >
        <Sparkles className="w-4 h-4" />
        {t("btn.help_write")}
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              {t("ai.suggestion")}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {isGenerating ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                {t("ai.generating")}
              </div>
            ) : error ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-red-600 text-center py-4">
                  <AlertCircle className="w-5 h-5" />
                  <span>{error}</span>
                </div>
                <div className="flex justify-center">
                  <Button onClick={handleRetry} variant="outline" size="sm">
                    {language === "ar" ? "إعادة المحاولة" : "Retry"}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <Textarea
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  rows={6}
                  placeholder="AI suggestion will appear here..."
                  className="resize-none"
                />
                {suggestion && (
                  <p className="text-xs text-gray-500">
                    {language === "ar"
                      ? "يمكنك تعديل النص أعلاه قبل قبوله"
                      : "You can edit the text above before accepting it"}
                  </p>
                )}
              </div>
            )}
          </div>

          <DialogFooter
            className={`flex gap-2 ${language === "ar" ? "flex-row-reverse" : ""}`}
          >
            <Button variant="outline" onClick={handleDiscard}>
              {t("btn.discard")}
            </Button>
            {suggestion && !isGenerating && !error && (
              <>
                <Button variant="outline" onClick={handleEdit}>
                  {t("btn.edit")}
                </Button>
                <Button onClick={handleAccept}>{t("btn.accept")}</Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
