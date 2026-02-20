import { supabase } from "@/integrations/supabase/client";

interface AggregationResult {
  success: boolean;
  articlesInserted?: number;
  error?: string;
  errors?: string[];
}

export const newsAggregatorApi = {
  /**
   * Déclenche l'agrégation des actualités depuis l'API Firecrawl
   */
  async triggerAggregation(options?: { query?: string; maxArticles?: number }): Promise<AggregationResult> {
    const { data, error } = await supabase.functions.invoke("aggregate-news", {
      body: options || {},
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return data as AggregationResult;
  },
};

