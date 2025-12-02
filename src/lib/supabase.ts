import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          phone_number: string;
          full_name: string | null;
          language: string;
          loyalty_level: string;
          loyalty_points: number;
          created_at: string;
        };
      };
      categories: {
        Row: {
          id: string;
          name_uz: string;
          name_ru: string;
          name_en: string;
          icon: string | null;
        };
      };
      products: {
        Row: {
          id: string;
          category_id: string;
          name_uz: string;
          name_ru: string;
          name_en: string;
          price: number;
          calories: number | null;
          image_url: string | null;
          is_promotion: boolean;
          promotion_price: number | null;
          average_rating: number;
        };
      };
    };
  };
};
