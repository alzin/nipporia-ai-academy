import { useEffect, useRef, useState, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { PasswordStrength } from "../types/registration.types";
import { RegistrationFormInputs, registrationSchema } from "../validation/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { calculatePasswordStrength } from "../utils/passwordStrength";
import api from "../services/api";
import { useForm } from "react-hook-form";
import { authErrorFrom } from "../utils/authErrors";
import { setStoredPlan, isValidPlanType, clearStoredPlan, getStoredPlan } from "../utils/planStorage";

export const useRegistration = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const effectivePlan = useMemo(() => {
    const urlPlan = searchParams.get("plan");

    if (urlPlan !== null) {
      if (isValidPlanType(urlPlan)) {
        return urlPlan;
      }
      return null; 
    }

    return getStoredPlan();
  }, [searchParams]);

  useEffect(() => {
    const urlPlan = searchParams.get("plan");

    if (urlPlan !== null) {
      if (isValidPlanType(urlPlan)) {
        setStoredPlan(urlPlan);
      } else {
        clearStoredPlan();
      }
    }
  }, [searchParams]);

  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({
    score: 0,
    feedback: [],
    color: "error",
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<RegistrationFormInputs>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
      marketingEmails: false,
    },
  });

  const passwordValue = watch("password");

  useEffect(() => {
    if (passwordValue) {
      setPasswordStrength(calculatePasswordStrength(passwordValue));
    } else {
      setPasswordStrength({ score: 0, feedback: [], color: "error" });
    }
  }, [passwordValue]);

  const onSubmit = async (data: RegistrationFormInputs) => {
    setServerError("");

    if (passwordStrength.score < 100) {
      setServerError("パスワードの条件をすべて満たしてから進んでください。");
      return;
    }

    setLoading(true);

    try {
      await api.post("/auth/register-new", {
        name: data.name,
        email: data.email,
        password: data.password,
        isVerifyEmail: false,
        marketingEmails: data.marketingEmails || false,
      });

      sessionStorage.setItem("registration_email", data.email);
      navigate("/register/verify");
    } catch (err: any) {
      const raw = err.response?.data?.error?.message || err.response?.data?.error;
      setServerError(
        authErrorFrom(
          raw ? { message: raw } : err,
          "登録できませんでした。もう一度お試しください。"
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const isProceeding = useRef(false);

  useEffect(() => {
    if (serverError) {
      isProceeding.current = false;
    }
  }, [serverError]);

  useEffect(() => {
    return () => {
      if (!isProceeding.current) {
        clearStoredPlan();
      }
    };
  }, []);

  const onValidSubmit = async (data: any) => {
    isProceeding.current = true;
    await onSubmit(data);
  };

  return {
    register,
    handleSubmit,
    setShowPassword,
    setShowConfirmPassword,
    onValidSubmit,
    setServerError,
    errors,
    isValid,
    showPassword,
    showConfirmPassword,
    loading,
    serverError,
    passwordStrength,
    passwordValue,
    effectivePlan,
  };
};