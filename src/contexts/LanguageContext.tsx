import { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    "nav.title": "Social Support Application",
    "nav.step": "Step",
    "nav.of": "of",

    // Buttons
    "btn.next": "Next",
    "btn.previous": "Previous",
    "btn.submit": "Submit Application",
    "btn.help_write": "Help Me Write",
    "btn.accept": "Accept",
    "btn.edit": "Edit",
    "btn.discard": "Discard",
    "btn.cancel": "Cancel",

    // Step 1: Personal Information
    "step1.title": "Personal Information",
    "step1.name": "Full Name",
    "step1.nationalId": "National ID",
    "step1.dateOfBirth": "Date of Birth",
    "step1.gender": "Gender",
    "step1.gender.male": "Male",
    "step1.gender.female": "Female",
    "step1.gender.other": "Other",
    "step1.address": "Address",
    "step1.city": "City",
    "step1.state": "State/Province",
    "step1.country": "Country",
    "step1.phone": "Phone Number",
    "step1.email": "Email Address",

    // Step 2: Family & Financial Info
    "step2.title": "Family & Financial Information",
    "step2.maritalStatus": "Marital Status",
    "step2.marital.single": "Single",
    "step2.marital.married": "Married",
    "step2.marital.divorced": "Divorced",
    "step2.marital.widowed": "Widowed",
    "step2.dependents": "Number of Dependents",
    "step2.employmentStatus": "Employment Status",
    "step2.employment.employed": "Employed",
    "step2.employment.unemployed": "Unemployed",
    "step2.employment.selfEmployed": "Self-Employed",
    "step2.employment.retired": "Retired",
    "step2.employment.disabled": "Disabled",
    "step2.monthlyIncome": "Monthly Income",
    "step2.housingStatus": "Housing Status",
    "step2.housing.owned": "Owned",
    "step2.housing.rented": "Rented",
    "step2.housing.homeless": "Homeless",
    "step2.housing.temporary": "Temporary Housing",

    // Step 3: Situation Descriptions
    "step3.title": "Situation Descriptions",
    "step3.currentFinancialSituation": "Current Financial Situation",
    "step3.currentFinancialSituation.placeholder":
      "Describe your current financial situation, including any debts, expenses, or financial challenges...",
    "step3.employmentCircumstances": "Employment Circumstances",
    "step3.employmentCircumstances.placeholder":
      "Describe your employment history, current job situation, or reasons for unemployment...",
    "step3.reasonForApplying": "Reason for Applying",
    "step3.reasonForApplying.placeholder":
      "Explain why you are applying for financial assistance and how it will help you...",

    // AI Assistant
    "ai.generating": "Generating AI suggestion...",
    "ai.error": "Failed to generate suggestion. Please try again.",
    "ai.suggestion": "AI Writing Assistant",

    // Messages
    "msg.required": "This field is required",
    "msg.email.invalid": "Please enter a valid email address",
    "msg.submitting": "Submitting your application...",
    "msg.success": "Application submitted successfully!",
    "msg.error": "Failed to submit application. Please try again.",
    "msg.invalid.number": "Please enter a valid number",
    "msg.min.length": "Please provide at least 50 characters",
    "msg.phone.invalid": "Please enter a valid phone number",
    "msg.nationalId.invalid": "Please enter a valid national ID",
    "msg.min.chars": "minimum characters required",
  },
  ar: {
    // Navigation
    "nav.title": "طلب الدعم الاجتماعي",
    "nav.step": "الخطوة",
    "nav.of": "من",

    // Buttons
    "btn.next": "التالي",
    "btn.previous": "السابق",
    "btn.submit": "إرسال الطلب",
    "btn.help_write": "ساعدني في الكتابة",
    "btn.accept": "قبول",
    "btn.edit": "تعديل",
    "btn.discard": "إلغاء",
    "btn.cancel": "إلغاء",

    // Step 1: Personal Information
    "step1.title": "المعلومات الشخصية",
    "step1.name": "الاسم الكامل",
    "step1.nationalId": "رقم الهوية الوطنية",
    "step1.dateOfBirth": "تاريخ الميلاد",
    "step1.gender": "الجنس",
    "step1.gender.male": "ذكر",
    "step1.gender.female": "أنثى",
    "step1.gender.other": "آخر",
    "step1.address": "العنوان",
    "step1.city": "المدينة",
    "step1.state": "المحافظة/الولاية",
    "step1.country": "البلد",
    "step1.phone": "رقم الهاتف",
    "step1.email": "البريد الإلكتروني",

    // Step 2: Family & Financial Info
    "step2.title": "معلومات الأسرة والوضع المالي",
    "step2.maritalStatus": "الحالة الاجتماعية",
    "step2.marital.single": "أعزب",
    "step2.marital.married": "متزوج",
    "step2.marital.divorced": "مطلق",
    "step2.marital.widowed": "أرمل",
    "step2.dependents": "عدد المعالين",
    "step2.employmentStatus": "حالة التوظيف",
    "step2.employment.employed": "موظف",
    "step2.employment.unemployed": "عاطل عن العمل",
    "step2.employment.selfEmployed": "يعمل لحسابه الخاص",
    "step2.employment.retired": "متقاعد",
    "step2.employment.disabled": "معاق",
    "step2.monthlyIncome": "الدخل الشهري",
    "step2.housingStatus": "حالة السكن",
    "step2.housing.owned": "مملوك",
    "step2.housing.rented": "مستأجر",
    "step2.housing.homeless": "بلا مأوى",
    "step2.housing.temporary": "سكن مؤقت",

    // Step 3: Situation Descriptions
    "step3.title": "وصف الحالة",
    "step3.currentFinancialSituation": "الوضع المالي الحالي",
    "step3.currentFinancialSituation.placeholder":
      "اوصف وضعك المالي الحالي، بما في ذلك أي ديون أو نفقات أو تحديات مالية...",
    "step3.employmentCircumstances": "ظروف العمل",
    "step3.employmentCircumstances.placeholder":
      "اوصف تاريخك الوظيفي، وضع العمل الحالي، أو أسباب البطالة...",
    "step3.reasonForApplying": "سبب التقديم",
    "step3.reasonForApplying.placeholder":
      "اشرح لماذا تتقدم بطلب للحصول على المساعدة المالية وكيف ستساعدك...",

    // AI Assistant
    "ai.generating": "جاري إنشاء اقتراح الذكاء الاصطناعي...",
    "ai.error": "فشل في إنشاء الاقتراح. يرجى المحاولة مرة أخرى.",
    "ai.suggestion": "مساعد الكتابة بالذكاء الاصطناعي",

    // Messages
    "msg.required": "هذا الحقل مطلوب",
    "msg.email.invalid": "يرجى إدخال عنوان بريد إلكتروني صحيح",
    "msg.submitting": "جاري إرسال طلبك...",
    "msg.success": "تم إرسال الطلب بنجاح!",
    "msg.error": "فشل في إرسال الطلب. يرجى المحاولة مرة أخرى.",
    "msg.invalid.number": "يرجى إدخال رقم صحيح",
    "msg.min.length": "يرجى تقديم 50 حرفاً على الأقل",
    "msg.phone.invalid": "يرجى إدخال رقم هاتف صحيح",
    "msg.nationalId.invalid": "يرجى إدخال رقم هوية وطنية صحيح",
    "msg.min.chars": "الحد الأدنى من الأحرف المطلوبة",
  },
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("language");
    if (saved && (saved === "en" || saved === "ar")) {
      setLanguage(saved as Language);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return (
      translations[language][
        key as keyof (typeof translations)[typeof language]
      ] || key
    );
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
