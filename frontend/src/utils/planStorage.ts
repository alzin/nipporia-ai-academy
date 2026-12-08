export const VALID_PLAN_TYPES = ['monthly', 'yearly'] as const;

export type PlanType = (typeof VALID_PLAN_TYPES)[number];

const PLAN_STORAGE_KEY = 'selectedPlan';

export const isValidPlanType = (value: unknown): value is PlanType => {
  return typeof value === 'string' && VALID_PLAN_TYPES.includes(value as PlanType);
};

export const getStoredPlan = (): PlanType | null => {
  try {
    const storedPlan = sessionStorage.getItem(PLAN_STORAGE_KEY);

    if (!storedPlan) {
      return null;
    }

    if (isValidPlanType(storedPlan)) {
      return storedPlan;
    }

    console.warn(`Invalid plan type found in sessionStorage: "${storedPlan}". Removing.`);
    sessionStorage.removeItem(PLAN_STORAGE_KEY);
    return null;
  } catch (error) {
    console.error('Failed to access sessionStorage:', error);
    return null;
  }
};

export const setStoredPlan = (plan: PlanType): boolean => {
  try {
    if (!isValidPlanType(plan)) {
      console.error(`Attempted to store invalid plan type: "${plan}"`);
      return false;
    }

    sessionStorage.setItem(PLAN_STORAGE_KEY, plan);
    return true;
  } catch (error) {
    console.error('Failed to store plan in sessionStorage:', error);
    return false;
  }
};

export const clearStoredPlan = (): void => {
  try {
    sessionStorage.removeItem(PLAN_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear plan from sessionStorage:', error);
  }
};

export const hasStoredPlan = (): boolean => {
  return getStoredPlan() !== null;
};
