import { getStoredPlan, PlanType } from './planStorage';

export type RegistrationFlowType = 'free_trial' | 'paid';

export interface RegistrationStep {
  id: string;
  label: string;
  path: string;
}

export interface RegistrationFlowConfig {
  flowType: RegistrationFlowType;
  totalSteps: number;
  steps: RegistrationStep[];
  selectedPlan: PlanType | null;
}

const FREE_TRIAL_STEPS: RegistrationStep[] = [
  {
    id: 'basic_info',
    label: 'アカウント情報',
    path: '/register',
  },
  {
    id: 'verify_email',
    label: 'メールアドレスの確認',
    path: '/register/verify',
  },
];

const PAID_FLOW_STEPS: RegistrationStep[] = [
  {
    id: 'basic_info',
    label: 'アカウント情報',
    path: '/register',
  },
  {
    id: 'verify_email',
    label: 'メールアドレスの確認',
    path: '/register/verify',
  },
  {
    id: 'checkout',
    label: 'お支払い',
    path: '/subscription',
  },
];

export const getRegistrationFlowType = (): RegistrationFlowType => {
  const storedPlan = getStoredPlan();
  return storedPlan ? 'paid' : 'free_trial';
};

export const getRegistrationFlowConfig = (): RegistrationFlowConfig => {
  const storedPlan = getStoredPlan();
  const flowType = storedPlan ? 'paid' : 'free_trial';
  const steps = flowType === 'paid' ? PAID_FLOW_STEPS : FREE_TRIAL_STEPS;

  return {
    flowType,
    totalSteps: steps.length,
    steps,
    selectedPlan: storedPlan,
  };
};

export const getStepNumber = (stepId: string): number => {
  const config = getRegistrationFlowConfig();
  const index = config.steps.findIndex(step => step.id === stepId);
  return index >= 0 ? index + 1 : 1;
};

export const getStepConfig = (stepId: string): RegistrationStep | undefined => {
  const config = getRegistrationFlowConfig();
  return config.steps.find(step => step.id === stepId);
};

export const getPostVerificationRedirect = (): string => {
  const config = getRegistrationFlowConfig();

  if (config.flowType === 'paid' && config.selectedPlan) {
    return `/subscription?plan=${config.selectedPlan}`;
  }

  return '/dashboard';
};

export const useRegistrationFlowData = (currentStepId: string) => {
  const config = getRegistrationFlowConfig();
  const currentStepNumber = getStepNumber(currentStepId);
  const currentStep = getStepConfig(currentStepId);

  return {
    ...config,
    currentStepNumber,
    currentStepLabel: currentStep?.label || '',
    isLastStep: currentStepNumber === config.totalSteps,
    isPaidFlow: config.flowType === 'paid',
    isFreeTrial: config.flowType === 'free_trial',
  };
};
