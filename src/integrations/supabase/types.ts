export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      articles: {
        Row: {
          category: Database["public"]["Enums"]["article_category"]
          content: string | null
          created_at: string
          id: string
          image_url: string | null
          is_featured: boolean | null
          is_moderated: boolean | null
          published_at: string
          region: Database["public"]["Enums"]["article_region"]
          share_count: number | null
          source_id: string | null
          source_name: string
          source_url: string
          summary: string | null
          tags: string[] | null
          title: string
          view_count: number | null
        }
        Insert: {
          category?: Database["public"]["Enums"]["article_category"]
          content?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_moderated?: boolean | null
          published_at?: string
          region?: Database["public"]["Enums"]["article_region"]
          share_count?: number | null
          source_id?: string | null
          source_name: string
          source_url: string
          summary?: string | null
          tags?: string[] | null
          title: string
          view_count?: number | null
        }
        Update: {
          category?: Database["public"]["Enums"]["article_category"]
          content?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_moderated?: boolean | null
          published_at?: string
          region?: Database["public"]["Enums"]["article_region"]
          share_count?: number | null
          source_id?: string | null
          source_name?: string
          source_url?: string
          summary?: string | null
          tags?: string[] | null
          title?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "articles_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "news_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      comments: {
        Row: {
          article_id: string
          content: string
          created_at: string
          id: string
          is_approved: boolean | null
          user_id: string
        }
        Insert: {
          article_id: string
          content: string
          created_at?: string
          id?: string
          is_approved?: boolean | null
          user_id: string
        }
        Update: {
          article_id?: string
          content?: string
          created_at?: string
          id?: string
          is_approved?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comments_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      news_sources: {
        Row: {
          article_count: number | null
          created_at: string
          id: string
          is_active: boolean
          last_scraped_at: string | null
          logo_url: string | null
          name: string
          region: Database["public"]["Enums"]["article_region"]
          rss_url: string | null
          scrape_interval_minutes: number | null
          url: string
        }
        Insert: {
          article_count?: number | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_scraped_at?: string | null
          logo_url?: string | null
          name: string
          region?: Database["public"]["Enums"]["article_region"]
          rss_url?: string | null
          scrape_interval_minutes?: number | null
          url: string
        }
        Update: {
          article_count?: number | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_scraped_at?: string | null
          logo_url?: string | null
          name?: string
          region?: Database["public"]["Enums"]["article_region"]
          rss_url?: string | null
          scrape_interval_minutes?: number | null
          url?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          followed_categories:
            | Database["public"]["Enums"]["article_category"][]
            | null
          followed_keywords: string[] | null
          id: string
          newsletter_daily: boolean | null
          newsletter_weekly: boolean | null
          plan: Database["public"]["Enums"]["subscription_plan"]
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          followed_categories?:
            | Database["public"]["Enums"]["article_category"][]
            | null
          followed_keywords?: string[] | null
          id?: string
          newsletter_daily?: boolean | null
          newsletter_weekly?: boolean | null
          plan?: Database["public"]["Enums"]["subscription_plan"]
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          followed_categories?:
            | Database["public"]["Enums"]["article_category"][]
            | null
          followed_keywords?: string[] | null
          id?: string
          newsletter_daily?: boolean | null
          newsletter_weekly?: boolean | null
          plan?: Database["public"]["Enums"]["subscription_plan"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trending_keywords: {
        Row: {
          category: Database["public"]["Enums"]["article_category"] | null
          count: number | null
          date: string
          id: string
          keyword: string
        }
        Insert: {
          category?: Database["public"]["Enums"]["article_category"] | null
          count?: number | null
          date?: string
          id?: string
          keyword: string
        }
        Update: {
          category?: Database["public"]["Enums"]["article_category"] | null
          count?: number | null
          date?: string
          id?: string
          keyword?: string
        }
        Relationships: []
      }
      user_favorites: {
        Row: {
          article_id: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_favorites_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      article_category:
        | "politique"
        | "economie"
        | "sport"
        | "societe"
        | "culture"
        | "international"
        | "sous-region"
        | "sante"
        | "technologie"
      article_region:
        | "benin"
        | "togo"
        | "nigeria"
        | "ghana"
        | "cote-divoire"
        | "senegal"
        | "burkina-faso"
        | "mali"
        | "niger"
        | "autres"
      subscription_plan: "free" | "premium"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      article_category: [
        "politique",
        "economie",
        "sport",
        "societe",
        "culture",
        "international",
        "sous-region",
        "sante",
        "technologie",
      ],
      article_region: [
        "benin",
        "togo",
        "nigeria",
        "ghana",
        "cote-divoire",
        "senegal",
        "burkina-faso",
        "mali",
        "niger",
        "autres",
      ],
      subscription_plan: ["free", "premium"],
    },
  },
} as const
