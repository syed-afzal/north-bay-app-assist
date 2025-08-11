import type React from "react";
import { createContext, useContext, useReducer, useEffect } from "react";

export interface FormData {
  // Step 1: Personal Information
  name: string;
  nationalId: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;

  // Step 2: Family & Financial Info
  maritalStatus: string;
  dependents: number;
  employmentStatus: string;
  monthlyIncome: string;
  housingStatus: string;

  // Step 3: Situation Descriptions
  currentFinancialSituation: string;
  employmentCircumstances: string;
  reasonForApplying: string;
}

interface FormState {
  currentStep: number;
  formData: FormData;
  isSubmitting: boolean;
}

type FormAction =
  | { type: "SET_STEP"; payload: number }
  | { type: "UPDATE_FORM_DATA"; payload: Partial<FormData> }
  | { type: "SET_SUBMITTING"; payload: boolean }
  | { type: "LOAD_FROM_STORAGE"; payload: FormState };

const initialFormData: FormData = {
  name: "",
  nationalId: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  city: "",
  state: "",
  country: "",
  phone: "",
  email: "",
  maritalStatus: "",
  dependents: 0,
  employmentStatus: "",
  monthlyIncome: "",
  housingStatus: "",
  currentFinancialSituation: "",
  employmentCircumstances: "",
  reasonForApplying: "",
};

const initialState: FormState = {
  currentStep: 1,
  formData: initialFormData,
  isSubmitting: false,
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_STEP":
      return { ...state, currentStep: action.payload };
    case "UPDATE_FORM_DATA":
      return {
        ...state,
        formData: { ...state.formData, ...action.payload },
      };
    case "SET_SUBMITTING":
      return { ...state, isSubmitting: action.payload };
    case "LOAD_FROM_STORAGE":
      return action.payload;
    default:
      return state;
  }
}

const FormContext = createContext<{
  state: FormState;
  dispatch: React.Dispatch<FormAction>;
} | null>(null);

export function FormProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(formReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("social-support-form");
    if (saved) {
      try {
        const parsedState = JSON.parse(saved);
        dispatch({ type: "LOAD_FROM_STORAGE", payload: parsedState });
      } catch (error) {
        console.error("Failed to load form data from storage:", error);
      }
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("social-support-form", JSON.stringify(state));
  }, [state]);

  return (
    <FormContext.Provider value={{ state, dispatch }}>
      {children}
    </FormContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useForm() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useForm must be used within a FormProvider");
  }
  return context;
}
