export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.15";
  };
  public: {
    Tables: {
      city_to_destination: {
        Row: {
          city: string;
          destination_id: string | null;
        };
        Insert: {
          city: string;
          destination_id?: string | null;
        };
        Update: {
          city?: string;
          destination_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "city_to_destination_destination_id_fkey";
            columns: ["destination_id"];
            isOneToOne: false;
            referencedRelation: "destinations";
            referencedColumns: ["destination_id"];
          },
        ];
      };
      destinations: {
        Row: {
          artwork_path: string | null;
          country: string | null;
          created_at: string;
          description: string | null;
          destination_id: string;
          featured: string | null;
          home_artwork_path: string | null;
          home_theme_class: string;
          hotel_count: number | null;
          icon_artwork_path: string | null;
          image: string | null;
          last_verified_at: string | null;
          name: string;
          poster_artwork_path: string | null;
          published_on_site: boolean;
          site_sort_order: number;
          slug: string;
          sort_order: number;
          status: string;
          theme_class: string;
          updated_at: string;
          window_note: string;
        };
        Insert: {
          artwork_path?: string | null;
          country?: string | null;
          created_at?: string;
          description?: string | null;
          destination_id?: string;
          featured?: string | null;
          home_artwork_path?: string | null;
          home_theme_class?: string;
          hotel_count?: number | null;
          icon_artwork_path?: string | null;
          image?: string | null;
          last_verified_at?: string | null;
          name: string;
          poster_artwork_path?: string | null;
          published_on_site?: boolean;
          site_sort_order?: number;
          slug: string;
          sort_order?: number;
          status?: string;
          theme_class?: string;
          updated_at?: string;
          window_note?: string;
        };
        Update: {
          artwork_path?: string | null;
          country?: string | null;
          created_at?: string;
          description?: string | null;
          destination_id?: string;
          featured?: string | null;
          home_artwork_path?: string | null;
          home_theme_class?: string;
          hotel_count?: number | null;
          icon_artwork_path?: string | null;
          image?: string | null;
          last_verified_at?: string | null;
          name?: string;
          poster_artwork_path?: string | null;
          published_on_site?: boolean;
          site_sort_order?: number;
          slug?: string;
          sort_order?: number;
          status?: string;
          theme_class?: string;
          updated_at?: string;
          window_note?: string;
        };
        Relationships: [
          {
            foreignKeyName: "destinations_destination_id_fkey";
            columns: ["destination_id"];
            isOneToOne: false;
            referencedRelation: "destinations";
            referencedColumns: ["destination_id"];
          },
        ];
      };
      detected_deals: {
        Row: {
          analysis_result: string | null;
          chain: string;
          gpt_error_reason: string | null;
          id: string;
          is_family_relevant: boolean | null;
          scraped_text: string | null;
          timestamp: string | null;
          url: string;
        };
        Insert: {
          analysis_result?: string | null;
          chain: string;
          gpt_error_reason?: string | null;
          id?: string;
          is_family_relevant?: boolean | null;
          scraped_text?: string | null;
          timestamp?: string | null;
          url: string;
        };
        Update: {
          analysis_result?: string | null;
          chain?: string;
          gpt_error_reason?: string | null;
          id?: string;
          is_family_relevant?: boolean | null;
          scraped_text?: string | null;
          timestamp?: string | null;
          url?: string;
        };
        Relationships: [];
      };
      hotel_media: {
        Row: {
          alt_text: string;
          caption: string | null;
          credit: string | null;
          created_at: string;
          hotel_id: string;
          id: string;
          last_verified_at: string | null;
          media_kind: string;
          room_option_id: string | null;
          sort_order: number;
          status: string;
          storage_path: string;
          updated_at: string;
        };
        Insert: {
          alt_text: string;
          caption?: string | null;
          credit?: string | null;
          created_at?: string;
          hotel_id: string;
          id?: string;
          last_verified_at?: string | null;
          media_kind: string;
          room_option_id?: string | null;
          sort_order?: number;
          status?: string;
          storage_path: string;
          updated_at?: string;
        };
        Update: {
          alt_text?: string;
          caption?: string | null;
          credit?: string | null;
          created_at?: string;
          hotel_id?: string;
          id?: string;
          last_verified_at?: string | null;
          media_kind?: string;
          room_option_id?: string | null;
          sort_order?: number;
          status?: string;
          storage_path?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "hotel_media_room_option_id_fkey";
            columns: ["room_option_id"];
            isOneToOne: false;
            referencedRelation: "room_options";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "hotel_media_hotel_id_fkey";
            columns: ["hotel_id"];
            isOneToOne: false;
            referencedRelation: "hotels";
            referencedColumns: ["id"];
          },
        ];
      };
      hotels: {
        Row: {
          address: string | null;
          booking_url: string | null;
          brand: string | null;
          chain_name: string | null;
          city: string | null;
          country: string | null;
          created_at: string;
          description: string | null;
          destination_id: string | null;
          destination_slug: string | null;
          family_deal_available: boolean | null;
          family_deal_only: boolean | null;
          family_highlights: string[];
          featured: boolean;
          id: string;
          image_urls: string | null;
          last_updated: string | null;
          last_verified_at: string | null;
          lat: number | null;
          lng: number | null;
          name: string;
          neighborhood: string;
          phone_number: string | null;
          place_id: string | null;
          price_level: number | null;
          price_max: number | null;
          price_min: number | null;
          property_name: string;
          published_on_site: boolean;
          review_count: number | null;
          review_score: number | null;
          room_notes: string | null;
          site_sort_order: number;
          slug: string;
          sort_order: number;
          star_rating: string | null;
          state: string | null;
          status: string;
          tags: string | null;
          updated_at: string;
          website: string | null;
        };
        Insert: {
          address?: string | null;
          booking_url?: string | null;
          brand?: string | null;
          chain_name?: string | null;
          city?: string | null;
          country?: string | null;
          created_at?: string;
          description?: string | null;
          destination_id?: string | null;
          destination_slug?: string | null;
          family_deal_available?: boolean | null;
          family_deal_only?: boolean | null;
          family_highlights?: string[];
          featured?: boolean;
          id?: string;
          image_urls?: string | null;
          last_updated?: string | null;
          last_verified_at?: string | null;
          lat?: number | null;
          lng?: number | null;
          name: string;
          neighborhood: string;
          phone_number?: string | null;
          place_id?: string | null;
          price_level?: number | null;
          price_max?: number | null;
          price_min?: number | null;
          property_name: string;
          published_on_site?: boolean;
          review_count?: number | null;
          review_score?: number | null;
          room_notes?: string | null;
          site_sort_order?: number;
          slug: string;
          sort_order?: number;
          star_rating?: string | null;
          state?: string | null;
          status?: string;
          tags?: string | null;
          updated_at?: string;
          website?: string | null;
        };
        Update: {
          address?: string | null;
          booking_url?: string | null;
          brand?: string | null;
          chain_name?: string | null;
          city?: string | null;
          country?: string | null;
          created_at?: string;
          description?: string | null;
          destination_id?: string | null;
          destination_slug?: string | null;
          family_deal_available?: boolean | null;
          family_deal_only?: boolean | null;
          family_highlights?: string[];
          featured?: boolean;
          id?: string;
          image_urls?: string | null;
          last_updated?: string | null;
          last_verified_at?: string | null;
          lat?: number | null;
          lng?: number | null;
          name?: string;
          neighborhood?: string;
          phone_number?: string | null;
          place_id?: string | null;
          price_level?: number | null;
          price_max?: number | null;
          price_min?: number | null;
          property_name?: string;
          published_on_site?: boolean;
          review_count?: number | null;
          review_score?: number | null;
          room_notes?: string | null;
          site_sort_order?: number;
          slug?: string;
          sort_order?: number;
          star_rating?: string | null;
          state?: string | null;
          status?: string;
          tags?: string | null;
          updated_at?: string;
          website?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "hotels_destination_id_fkey";
            columns: ["destination_id"];
            isOneToOne: false;
            referencedRelation: "destinations";
            referencedColumns: ["destination_id"];
          },
          {
            foreignKeyName: "hotels_destination_editorial_fkey";
            columns: ["destination_id"];
            isOneToOne: false;
            referencedRelation: "destinations";
            referencedColumns: ["destination_id"];
          },
        ];
      };
      images: {
        Row: {
          all_images: string | null;
          alt_text: string | null;
          created_at: string | null;
          createed_at: string | null;
          gallery_images: string | null;
          id: number;
          image_order: number | null;
          image_type: string | null;
          is_primary: boolean | null;
          place_id: string | null;
          primary_image: string | null;
          property_name: string | null;
          secondary_image: string | null;
        };
        Insert: {
          all_images?: string | null;
          alt_text?: string | null;
          created_at?: string | null;
          createed_at?: string | null;
          gallery_images?: string | null;
          id?: number;
          image_order?: number | null;
          image_type?: string | null;
          is_primary?: boolean | null;
          place_id?: string | null;
          primary_image?: string | null;
          property_name?: string | null;
          secondary_image?: string | null;
        };
        Update: {
          all_images?: string | null;
          alt_text?: string | null;
          created_at?: string | null;
          createed_at?: string | null;
          gallery_images?: string | null;
          id?: number;
          image_order?: number | null;
          image_type?: string | null;
          is_primary?: boolean | null;
          place_id?: string | null;
          primary_image?: string | null;
          property_name?: string | null;
          secondary_image?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "images_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "hotels";
            referencedColumns: ["place_id"];
          },
        ];
      };
      ingest_audit: {
        Row: {
          at: string | null;
          id: number;
          note: Json;
          table_name: string;
        };
        Insert: {
          at?: string | null;
          id?: number;
          note: Json;
          table_name: string;
        };
        Update: {
          at?: string | null;
          id?: number;
          note?: Json;
          table_name?: string;
        };
        Relationships: [];
      };
      room_options: {
        Row: {
          bathrooms: number | null;
          beds: string;
          connecting_status: string;
          enclosed_bedrooms: number | null;
          additional_sleeping_spaces: number | null;
          connection_guarantee: string;
          sleeping_arrangement: string | null;
          bathroom_summary: string | null;
          sleeping_spaces: Json | null;
          created_at: string;
          description: string | null;
          fifth_bed_details: string;
          hotel_id: string;
          id: string;
          last_verified_at: string | null;
          max_occupancy: number;
          room_type: string;
          size_sq_ft: number | null;
          slug: string;
          sort_order: number;
          status: string;
          updated_at: string;
        };
        Insert: {
          bathrooms?: number | null;
          beds: string;
          connecting_status?: string;
          enclosed_bedrooms?: number | null;
          additional_sleeping_spaces?: number | null;
          connection_guarantee?: string;
          sleeping_arrangement?: string | null;
          bathroom_summary?: string | null;
          sleeping_spaces?: Json | null;
          created_at?: string;
          description?: string | null;
          fifth_bed_details: string;
          hotel_id: string;
          id?: string;
          last_verified_at?: string | null;
          max_occupancy: number;
          room_type: string;
          size_sq_ft?: number | null;
          slug: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Update: {
          bathrooms?: number | null;
          beds?: string;
          connecting_status?: string;
          enclosed_bedrooms?: number | null;
          additional_sleeping_spaces?: number | null;
          connection_guarantee?: string;
          sleeping_arrangement?: string | null;
          bathroom_summary?: string | null;
          sleeping_spaces?: Json | null;
          created_at?: string;
          description?: string | null;
          fifth_bed_details?: string;
          hotel_id?: string;
          id?: string;
          last_verified_at?: string | null;
          max_occupancy?: number;
          room_type?: string;
          size_sq_ft?: number | null;
          slug?: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "room_options_hotel_id_fkey";
            columns: ["hotel_id"];
            isOneToOne: false;
            referencedRelation: "hotels";
            referencedColumns: ["id"];
          },
        ];
      };
      rooms: {
        Row: {
          ada: boolean | null;
          additional_bath: string | null;
          bed_configuration: string | null;
          bed_count: number | null;
          design_forward: string | null;
          destination_id: string | null;
          id: string;
          image_urls: string | null;
          inserted_at: string | null;
          kitchen_features: string | null;
          max_occupancy: number | null;
          neighborhood: string | null;
          notes: string | null;
          place_id: string | null;
          price_example: string | null;
          price_level: string | null;
          property_name: string | null;
          published_on_site: boolean;
          room_type: string | null;
          separate_bedroom: string | null;
          site_sort_order: number;
          square_footage: number | null;
          web_url: string | null;
        };
        Insert: {
          ada?: boolean | null;
          additional_bath?: string | null;
          bed_configuration?: string | null;
          bed_count?: number | null;
          design_forward?: string | null;
          destination_id?: string | null;
          id?: string;
          image_urls?: string | null;
          inserted_at?: string | null;
          kitchen_features?: string | null;
          max_occupancy?: number | null;
          neighborhood?: string | null;
          notes?: string | null;
          place_id?: string | null;
          price_example?: string | null;
          price_level?: string | null;
          property_name?: string | null;
          published_on_site?: boolean;
          room_type?: string | null;
          separate_bedroom?: string | null;
          site_sort_order?: number;
          square_footage?: number | null;
          web_url?: string | null;
        };
        Update: {
          ada?: boolean | null;
          additional_bath?: string | null;
          bed_configuration?: string | null;
          bed_count?: number | null;
          design_forward?: string | null;
          destination_id?: string | null;
          id?: string;
          image_urls?: string | null;
          inserted_at?: string | null;
          kitchen_features?: string | null;
          max_occupancy?: number | null;
          neighborhood?: string | null;
          notes?: string | null;
          place_id?: string | null;
          price_example?: string | null;
          price_level?: string | null;
          property_name?: string | null;
          published_on_site?: boolean;
          room_type?: string | null;
          separate_bedroom?: string | null;
          site_sort_order?: number;
          square_footage?: number | null;
          web_url?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "rooms_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "hotels";
            referencedColumns: ["place_id"];
          },
        ];
      };
      seed_hotels: {
        Row: {
          address: string | null;
          created_at: string | null;
          lat: number | null;
          lng: number | null;
          name: string;
          phone_e164: string | null;
          place_id: string;
          rating: number | null;
          rating_count: number | null;
          raw: Json | null;
          source: string;
          website: string | null;
        };
        Insert: {
          address?: string | null;
          created_at?: string | null;
          lat?: number | null;
          lng?: number | null;
          name: string;
          phone_e164?: string | null;
          place_id: string;
          rating?: number | null;
          rating_count?: number | null;
          raw?: Json | null;
          source?: string;
          website?: string | null;
        };
        Update: {
          address?: string | null;
          created_at?: string | null;
          lat?: number | null;
          lng?: number | null;
          name?: string;
          phone_e164?: string | null;
          place_id?: string;
          rating?: number | null;
          rating_count?: number | null;
          raw?: Json | null;
          source?: string;
          website?: string | null;
        };
        Relationships: [];
      };
      waitlist: {
        Row: {
          created_at: string | null;
          email: string;
          id: string;
          source: string | null;
        };
        Insert: {
          created_at?: string | null;
          email: string;
          id?: string;
          source?: string | null;
        };
        Update: {
          created_at?: string | null;
          email?: string;
          id?: string;
          source?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      get_complete_schema: {
        Args: Record<PropertyKey, never>;
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;
type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends { Insert: infer I }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends { Update: infer U }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
