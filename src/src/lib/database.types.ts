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
    PostgrestVersion: "17.1"
  }
  b2s_cms: {
    Tables: {
      admin_members: {
        Row: {
          active: boolean
          created_at: string
          email: string
          id: string
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          email: string
          id?: string
          role?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          email?: string
          id?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      content_items: {
        Row: {
          content_type: string
          created_at: string
          created_by: string | null
          featured: boolean
          id: string
          publish_at: string | null
          slug: string
          sort_order: number
          status: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          content_type: string
          created_at?: string
          created_by?: string | null
          featured?: boolean
          id?: string
          publish_at?: string | null
          slug: string
          sort_order?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content_type?: string
          created_at?: string
          created_by?: string | null
          featured?: boolean
          id?: string
          publish_at?: string | null
          slug?: string
          sort_order?: number
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      content_media: {
        Row: {
          content_id: string
          media_id: string
          role: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          content_id: string
          media_id: string
          role?: string
          sort_order?: number
        }
        Update: {
          content_id?: string
          media_id?: string
          role?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "content_media_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_media_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      content_metrics: {
        Row: {
          content_id: string
          id: string
          labels: NonNullable<Json>
          metric_key: string
          sort_order: number
          source_note: string | null
          value_text: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          content_id: string
          id?: string
          labels?: NonNullable<Json>
          metric_key: string
          sort_order?: number
          source_note?: string | null
          value_text: string
          verified?: boolean
        }
        Update: {
          content_id?: string
          id?: string
          labels?: NonNullable<Json>
          metric_key?: string
          sort_order?: number
          source_note?: string | null
          value_text?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "content_metrics_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      content_relations: {
        Row: {
          from_content_id: string
          relation_type: string
          sort_order: number
          to_content_id: string
        }
        ComputedFields: never
        Insert: {
          from_content_id: string
          relation_type: string
          sort_order?: number
          to_content_id: string
        }
        Update: {
          from_content_id?: string
          relation_type?: string
          sort_order?: number
          to_content_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_relations_from_content_id_fkey"
            columns: ["from_content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_relations_to_content_id_fkey"
            columns: ["to_content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      content_revisions: {
        Row: {
          change_note: string | null
          changed_by: string | null
          content_id: string
          created_at: string
          id: string
          revision_number: number
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          change_note?: string | null
          changed_by?: string | null
          content_id: string
          created_at?: string
          id?: string
          revision_number: number
          snapshot: NonNullable<Json>
        }
        Update: {
          change_note?: string | null
          changed_by?: string | null
          content_id?: string
          created_at?: string
          id?: string
          revision_number?: number
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "content_revisions_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      content_terms: {
        Row: {
          content_id: string
          term_id: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          term_id: string
        }
        Update: {
          content_id?: string
          term_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_terms_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_terms_term_id_fkey"
            columns: ["term_id"]
            isOneToOne: false
            referencedRelation: "taxonomy_terms"
            referencedColumns: ["id"]
          },
        ]
      }
      content_translations: {
        Row: {
          body: NonNullable<Json>
          content_id: string
          created_at: string
          excerpt: string | null
          eyebrow: string | null
          id: string
          image_alt: string | null
          locale: string
          og_image_path: string | null
          seo_description: string | null
          seo_title: string | null
          subtitle: string | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: NonNullable<Json>
          content_id: string
          created_at?: string
          excerpt?: string | null
          eyebrow?: string | null
          id?: string
          image_alt?: string | null
          locale: string
          og_image_path?: string | null
          seo_description?: string | null
          seo_title?: string | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          body?: NonNullable<Json>
          content_id?: string
          created_at?: string
          excerpt?: string | null
          eyebrow?: string | null
          id?: string
          image_alt?: string | null
          locale?: string
          og_image_path?: string | null
          seo_description?: string | null
          seo_title?: string | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_translations_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      media_assets: {
        Row: {
          alt_text: NonNullable<Json>
          caption: NonNullable<Json>
          created_at: string
          credit: string | null
          file_size: number | null
          height: number | null
          id: string
          is_official: boolean
          mime_type: string | null
          storage_bucket: string
          storage_path: string
          uploaded_by: string | null
          width: number | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: NonNullable<Json>
          caption?: NonNullable<Json>
          created_at?: string
          credit?: string | null
          file_size?: number | null
          height?: number | null
          id?: string
          is_official?: boolean
          mime_type?: string | null
          storage_bucket?: string
          storage_path: string
          uploaded_by?: string | null
          width?: number | null
        }
        Update: {
          alt_text?: NonNullable<Json>
          caption?: NonNullable<Json>
          created_at?: string
          credit?: string | null
          file_size?: number | null
          height?: number | null
          id?: string
          is_official?: boolean
          mime_type?: string | null
          storage_bucket?: string
          storage_path?: string
          uploaded_by?: string | null
          width?: number | null
        }
        Relationships: []
      }
      taxonomy_terms: {
        Row: {
          id: string
          labels: NonNullable<Json>
          slug: string
          sort_order: number
          taxonomy: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          labels?: NonNullable<Json>
          slug: string
          sort_order?: number
          taxonomy: string
        }
        Update: {
          id?: string
          labels?: NonNullable<Json>
          slug?: string
          sort_order?: number
          taxonomy?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_editor: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  b2s_homolog: {
    Tables: {
      applications: {
        Row: {
          area: string
          city: string | null
          email: string
          full_name: string
          id: string
          job_slug: string
          job_title: string
          kind: string
          locale: string
          network_hash: string
          note: string | null
          phone: string | null
          profile: string | null
          resume_pdf: string | null
          submitted_at: string
        }
        ComputedFields: never
        Insert: {
          area: string
          city?: string | null
          email: string
          full_name: string
          id?: string
          job_slug?: string
          job_title?: string
          kind: string
          locale: string
          network_hash: string
          note?: string | null
          phone?: string | null
          profile?: string | null
          resume_pdf?: string | null
          submitted_at?: string
        }
        Update: {
          area?: string
          city?: string | null
          email?: string
          full_name?: string
          id?: string
          job_slug?: string
          job_title?: string
          kind?: string
          locale?: string
          network_hash?: string
          note?: string | null
          phone?: string | null
          profile?: string | null
          resume_pdf?: string | null
          submitted_at?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          business: string
          challenge: string
          company: string
          crm_state: string
          entry_path: string
          full_name: string
          id: string
          interest: string
          network_hash: string
          page_path: string
          phone: string | null
          submitted_at: string
          utm: NonNullable<Json>
          work_email: string
        }
        ComputedFields: never
        Insert: {
          business: string
          challenge: string
          company: string
          crm_state?: string
          entry_path: string
          full_name: string
          id?: string
          interest: string
          network_hash: string
          page_path: string
          phone?: string | null
          submitted_at?: string
          utm: NonNullable<Json>
          work_email: string
        }
        Update: {
          business?: string
          challenge?: string
          company?: string
          crm_state?: string
          entry_path?: string
          full_name?: string
          id?: string
          interest?: string
          network_hash?: string
          page_path?: string
          phone?: string | null
          submitted_at?: string
          utm?: NonNullable<Json>
          work_email?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  b2s_cms: {
    Enums: {},
  },
  b2s_homolog: {
    Enums: {},
  },
} as const

