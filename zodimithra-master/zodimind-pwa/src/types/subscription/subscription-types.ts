export interface SubscriptionPlan {
  plans: Plan[];
  current_plan: Currentplan;
}
interface Currentplan {
  id: number;
  name: string;
  price: string;
  duration_days: number;
  articles_limit: number;
  webinars_limit: number;
  description: string;
  is_active: number;
  user_id: number;
  articles_viewed: number;
  webinars_attended: number;
  created_at: string;
  updated_at: string;
}
interface Plan {
  id: number;
  name: string;
  price: string;
  duration_days: number;
  articles_limit?: number;
  webinars_limit?: number;
  description?: string;
  is_active: number;
  user_id: number;
  created_at: string;
  updated_at: string;
}