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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      categories: {
        Row: {
          created_at: string
          description: string | null
          display_order: number | null
          id: string
          image_url: string | null
          is_active: boolean | null
          name: string
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name: string
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name?: string
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          email: string
          id: string
          name: string
          neighborhood: string | null
          restaurant_id: string
          updated_at: string
          user_id: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          email: string
          id?: string
          name: string
          neighborhood?: string | null
          restaurant_id: string
          updated_at?: string
          user_id: string
          whatsapp: string
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          neighborhood?: string | null
          restaurant_id?: string
          updated_at?: string
          user_id?: string
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_areas: {
        Row: {
          created_at: string
          display_order: number | null
          fee: number
          id: string
          is_active: boolean | null
          name: string
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number | null
          fee?: number
          id?: string
          is_active?: boolean | null
          name: string
          restaurant_id: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          fee?: number
          id?: string
          is_active?: boolean | null
          name?: string
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_areas_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_sessions: {
        Row: {
          accuracy_m: number | null
          created_at: string
          dest_lat: number | null
          dest_lng: number | null
          eta_distance_m: number | null
          eta_seconds: number | null
          eta_updated_at: string | null
          expires_at: string
          lat: number | null
          lng: number | null
          location_updated_at: string | null
          order_id: string
          restaurant_id: string
          session_token: string
        }
        ComputedFields: never
        Insert: {
          accuracy_m?: number | null
          created_at?: string
          dest_lat?: number | null
          dest_lng?: number | null
          eta_distance_m?: number | null
          eta_seconds?: number | null
          eta_updated_at?: string | null
          expires_at?: string
          lat?: number | null
          lng?: number | null
          location_updated_at?: string | null
          order_id: string
          restaurant_id: string
          session_token?: string
        }
        Update: {
          accuracy_m?: number | null
          created_at?: string
          dest_lat?: number | null
          dest_lng?: number | null
          eta_distance_m?: number | null
          eta_seconds?: number | null
          eta_updated_at?: string | null
          expires_at?: string
          lat?: number | null
          lng?: number | null
          location_updated_at?: string | null
          order_id?: string
          restaurant_id?: string
          session_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_sessions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "delivery_sessions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string
          customer_address: string | null
          customer_name: string | null
          customer_phone: string | null
          delivered_at: string | null
          delivery_code: string | null
          delivery_confirmed_by: string | null
          delivery_mode: string | null
          estimated_delivery_at: string | null
          id: string
          items: NonNullable<Json>
          notes: string | null
          out_for_delivery_at: string | null
          ready_at: string | null
          restaurant_id: string
          source: string
          status: Database["public"]["Enums"]["order_status"] | null
          table_number: string | null
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_address?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_code?: string | null
          delivery_confirmed_by?: string | null
          delivery_mode?: string | null
          estimated_delivery_at?: string | null
          id?: string
          items: NonNullable<Json>
          notes?: string | null
          out_for_delivery_at?: string | null
          ready_at?: string | null
          restaurant_id: string
          source?: string
          status?: Database["public"]["Enums"]["order_status"] | null
          table_number?: string | null
          total: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_address?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_code?: string | null
          delivery_confirmed_by?: string | null
          delivery_mode?: string | null
          estimated_delivery_at?: string | null
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          out_for_delivery_at?: string | null
          ready_at?: string | null
          restaurant_id?: string
          source?: string
          status?: Database["public"]["Enums"]["order_status"] | null
          table_number?: string | null
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          created_at: string
          features: Json | null
          id: string
          is_active: boolean | null
          max_products: number | null
          name: string
          price: number
          slug: string
          type: Database["public"]["Enums"]["plan_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          features?: Json | null
          id?: string
          is_active?: boolean | null
          max_products?: number | null
          name: string
          price: number
          slug: string
          type: Database["public"]["Enums"]["plan_type"]
        }
        Update: {
          created_at?: string
          features?: Json | null
          id?: string
          is_active?: boolean | null
          max_products?: number | null
          name?: string
          price?: number
          slug?: string
          type?: Database["public"]["Enums"]["plan_type"]
        }
        Relationships: []
      }
      product_additionals: {
        Row: {
          created_at: string
          id: string
          name: string
          price: number
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          price: number
          product_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          price?: number
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_additionals_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_images: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          image_url: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          image_url: string
          product_id: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          image_url?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_reviews: {
        Row: {
          comment: string | null
          created_at: string
          customer_name: string
          id: string
          is_approved: boolean | null
          order_id: string | null
          product_id: string
          rating: number
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          customer_name: string
          id?: string
          is_approved?: boolean | null
          order_id?: string | null
          product_id: string
          rating: number
          restaurant_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          customer_name?: string
          id?: string
          is_approved?: boolean | null
          order_id?: string | null
          product_id?: string
          rating?: number
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_reviews_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variations: {
        Row: {
          created_at: string
          id: string
          name: string
          price: number
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          price: number
          product_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          price?: number
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variations_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string
          cost_price: number | null
          created_at: string
          current_stock: number | null
          description: string | null
          featured_order: number | null
          id: string
          image_url: string | null
          is_active: boolean | null
          is_featured: boolean | null
          min_stock: number | null
          name: string
          price: number
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          cost_price?: number | null
          created_at?: string
          current_stock?: number | null
          description?: string | null
          featured_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_featured?: boolean | null
          min_stock?: number | null
          name: string
          price: number
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          category_id?: string
          cost_price?: number | null
          created_at?: string
          current_stock?: number | null
          description?: string | null
          featured_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_featured?: boolean | null
          min_stock?: number | null
          name?: string
          price?: number
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      promotion_campaigns: {
        Row: {
          created_at: string
          error_count: number | null
          id: string
          message: string
          name: string
          restaurant_id: string
          scheduled_at: string | null
          sent_at: string | null
          sent_count: number | null
          status: string
          total_recipients: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_count?: number | null
          id?: string
          message: string
          name: string
          restaurant_id: string
          scheduled_at?: string | null
          sent_at?: string | null
          sent_count?: number | null
          status?: string
          total_recipients?: number | null
        }
        Update: {
          created_at?: string
          error_count?: number | null
          id?: string
          message?: string
          name?: string
          restaurant_id?: string
          scheduled_at?: string | null
          sent_at?: string | null
          sent_count?: number | null
          status?: string
          total_recipients?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "promotion_campaigns_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      promotion_sends: {
        Row: {
          campaign_id: string
          created_at: string
          customer_id: string
          customer_phone: string
          error_message: string | null
          id: string
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          customer_id: string
          customer_phone: string
          error_message?: string | null
          id?: string
          sent_at?: string | null
          status?: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          customer_id?: string
          customer_phone?: string
          error_message?: string | null
          id?: string
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "promotion_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "promotion_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "promotion_sends_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_tables: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          restaurant_id: string
          status: string | null
          table_number: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          restaurant_id: string
          status?: string | null
          table_number: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          restaurant_id?: string
          status?: string | null
          table_number?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_tables_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurants: {
        Row: {
          address: string | null
          cover_url: string | null
          cpf_cnpj: string | null
          created_at: string
          delivery_fee: number | null
          description: string | null
          dine_in_enabled: boolean | null
          evolution_api_key: string | null
          evolution_api_url: string | null
          evolution_instance_name: string | null
          font_family: string | null
          free_delivery_minimum: number | null
          id: string
          is_open: boolean | null
          logo_url: string | null
          name: string
          opening_hours: string | null
          order_welcome_message: string | null
          owner_id: string
          pickup_enabled: boolean | null
          primary_color: string | null
          secondary_color: string | null
          slug: string
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          cover_url?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          delivery_fee?: number | null
          description?: string | null
          dine_in_enabled?: boolean | null
          evolution_api_key?: string | null
          evolution_api_url?: string | null
          evolution_instance_name?: string | null
          font_family?: string | null
          free_delivery_minimum?: number | null
          id?: string
          is_open?: boolean | null
          logo_url?: string | null
          name: string
          opening_hours?: string | null
          order_welcome_message?: string | null
          owner_id: string
          pickup_enabled?: boolean | null
          primary_color?: string | null
          secondary_color?: string | null
          slug: string
          updated_at?: string
          whatsapp: string
        }
        Update: {
          address?: string | null
          cover_url?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          delivery_fee?: number | null
          description?: string | null
          dine_in_enabled?: boolean | null
          evolution_api_key?: string | null
          evolution_api_url?: string | null
          evolution_instance_name?: string | null
          font_family?: string | null
          free_delivery_minimum?: number | null
          id?: string
          is_open?: boolean | null
          logo_url?: string | null
          name?: string
          opening_hours?: string | null
          order_welcome_message?: string | null
          owner_id?: string
          pickup_enabled?: boolean | null
          primary_color?: string | null
          secondary_color?: string | null
          slug?: string
          updated_at?: string
          whatsapp?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string
          current_period_end: string
          current_period_start: string
          id: string
          plan_id: string
          restaurant_id: string
          status: string
          trial_ends_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string
          current_period_start?: string
          id?: string
          plan_id: string
          restaurant_id: string
          status?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_period_end?: string
          current_period_start?: string
          id?: string
          plan_id?: string
          restaurant_id?: string
          status?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: true
            referencedRelation: "restaurants"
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
        ComputedFields: never
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_greetings: {
        Row: {
          created_at: string
          customer_phone: string
          id: string
          last_greeted_at: string
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_phone: string
          id?: string
          last_greeted_at?: string
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_phone?: string
          id?: string
          last_greeted_at?: string
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_greetings_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      confirm_delivery_by_code: {
        Args: { _code: string }
        Returns: {
          message: string
          order_id: string
          success: boolean
        }[]
      }
      confirm_delivery_by_customer: {
        Args: { _order_id: string }
        Returns: {
          message: string
          success: boolean
        }[]
      }
      get_delivery_tracking: {
        Args: { _order_id: string }
        Returns: {
          dest_lat: number
          dest_lng: number
          estimated_delivery_at: string
          eta_distance_m: number
          eta_seconds: number
          eta_updated_at: string
          lat: number
          lng: number
          location_updated_at: string
          status: Database["public"]["Enums"]["order_status"]
        }[]
      }
      get_my_products: {
        Args: { p_restaurant_id: string }
        Returns: {
          category_id: string
          cost_price: number | null
          created_at: string
          current_stock: number | null
          description: string | null
          featured_order: number | null
          id: string
          image_url: string | null
          is_active: boolean | null
          is_featured: boolean | null
          min_stock: number | null
          name: string
          price: number
          restaurant_id: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "products"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_my_restaurant: {
        Args: Record<PropertyKey, never>
        Returns: {
          address: string | null
          cover_url: string | null
          cpf_cnpj: string | null
          created_at: string
          delivery_fee: number | null
          description: string | null
          dine_in_enabled: boolean | null
          evolution_api_key: string | null
          evolution_api_url: string | null
          evolution_instance_name: string | null
          font_family: string | null
          free_delivery_minimum: number | null
          id: string
          is_open: boolean | null
          logo_url: string | null
          name: string
          opening_hours: string | null
          order_welcome_message: string | null
          owner_id: string
          pickup_enabled: boolean | null
          primary_color: string | null
          secondary_color: string | null
          slug: string
          updated_at: string
          whatsapp: string
        }[]
        SetofOptions: {
          from: "*"
          to: "restaurants"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_order_by_delivery_code: {
        Args: { _code: string }
        Returns: {
          created_at: string
          customer_address: string
          customer_name: string
          id: string
          restaurant_id: string
          restaurant_name: string
          status: Database["public"]["Enums"]["order_status"]
          total: number
        }[]
      }
      get_order_for_review: {
        Args: { _order_id: string }
        Returns: {
          already_reviewed: boolean
          customer_name: string
          id: string
          items: Json
          restaurant_id: string
          restaurant_logo_url: string
          restaurant_name: string
          restaurant_slug: string
          status: Database["public"]["Enums"]["order_status"]
          total: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_restaurant_owner: {
        Args: { _restaurant_id: string; _user_id: string }
        Returns: boolean
      }
      mark_order_delivered: {
        Args: { _order_id: string }
        Returns: {
          message: string
          success: boolean
        }[]
      }
      promote_user_to_admin: {
        Args: { user_email: string }
        Returns: undefined
      }
      start_delivery_session: {
        Args: { _code: string }
        Returns: {
          customer_address: string
          customer_name: string
          message: string
          order_id: string
          restaurant_name: string
          session_token: string
          success: boolean
          total: number
        }[]
      }
      update_delivery_location: {
        Args: {
          _accuracy?: number
          _lat: number
          _lng: number
          _order_id: string
          _token: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
      order_status:
        | "pending"
        | "confirmed"
        | "preparing"
        | "ready"
        | "out_for_delivery"
        | "delivered"
        | "cancelled"
      plan_type: "basic" | "pro" | "premium"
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
  public: {
    Enums: {
      app_role: ["admin", "user"],
      order_status: [
        "pending",
        "confirmed",
        "preparing",
        "ready",
        "out_for_delivery",
        "delivered",
        "cancelled",
      ],
      plan_type: ["basic", "pro", "premium"],
    },
  },
} as const
