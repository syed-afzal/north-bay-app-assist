"use client";

import { useLanguage } from "../contexts/LanguageContext";
import { Button } from "./ui/Button/Button";
import { Globe } from "lucide-react";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLanguage(language === "en" ? "ar" : "en")}
      className="flex items-center gap-2"
    >
      <Globe className="w-4 h-4" />
      {language === "en" ? "العربية" : "English"}
    </Button>
  );
}
