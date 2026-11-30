export type Goal = 'lose' | 'maintain' | 'gain';

export interface MealPlan {
  id: string;
  title: string;
  goal: Goal;
  calories: number; // daily kcal target
}

export interface MealPlansResponse {
  mealPlans: MealPlan[];
}

// ---------- Diets ----------

export interface Diet {
  id: string;
  title: string;
}

export interface DietsResponse {
  diets: Diet[];
}

// ---------- Fitness programs ----------

export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced';

export type Equipment = 'none' | 'dumbbells' | 'gym';

export interface FitnessProgram {
  id: string;
  title: string;
  level: FitnessLevel;
  durationWeeks: number;
  daysPerWeek: number;
  sessionMinutes: number;
  equipment: Equipment;
}

export interface FitnessProgramsResponse {
  fitnessPrograms: FitnessProgram[];
}

// ---------- Combined home response (if you merge into one endpoint) ----------

export type HomeResponse = MealPlansResponse &
  DietsResponse &
  FitnessProgramsResponse;
