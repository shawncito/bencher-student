export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      admins: {
        Row: {
          id: string
          name: string
        }
        Insert: {
          id?: string
          name: string
        }
        Update: {
          id?: string
          name?: string
        }
        Relationships: []
      }
      guards: {
        Row: {
          badge_number: string
          first_name: string
          id: string
          last_name: string
          phone_number: string | null
          shift: string | null
        }
        Insert: {
          badge_number: string
          first_name: string
          id?: string
          last_name: string
          phone_number?: string | null
          shift?: string | null
        }
        Update: {
          badge_number?: string
          first_name?: string
          id?: string
          last_name?: string
          phone_number?: string | null
          shift?: string | null
        }
        Relationships: []
      }
      monitors: {
        Row: {
          monitor_id: string
          student_id: string
        }
        Insert: {
          monitor_id?: string
          student_id?: string
        }
        Update: {
          monitor_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "Monitor_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      passes: {
        Row: {
          entry_observation: string | null
          entry_stamped_by: string | null
          entry_timestamp: string | null
          exit_stamped_by: string | null
          exit_timestamp: string | null
          id: string
          overridden: boolean | null
          overridden_by: string | null
          overridden_reason: string | null
          overridden_timestamp: string | null
          requested_timestamp: string
          resolved_by: string
          resolved_reason: string | null
          resolved_timestamp: string | null
          status: string
          student_id: string | null
        }
        Insert: {
          entry_observation?: string | null
          entry_stamped_by?: string | null
          entry_timestamp?: string | null
          exit_stamped_by?: string | null
          exit_timestamp?: string | null
          id?: string
          overridden?: boolean | null
          overridden_by?: string | null
          overridden_reason?: string | null
          overridden_timestamp?: string | null
          requested_timestamp?: string
          resolved_by: string
          resolved_reason?: string | null
          resolved_timestamp?: string | null
          status: string
          student_id?: string | null
        }
        Update: {
          entry_observation?: string | null
          entry_stamped_by?: string | null
          entry_timestamp?: string | null
          exit_stamped_by?: string | null
          exit_timestamp?: string | null
          id?: string
          overridden?: boolean | null
          overridden_by?: string | null
          overridden_reason?: string | null
          overridden_timestamp?: string | null
          requested_timestamp?: string
          resolved_by?: string
          resolved_reason?: string | null
          resolved_timestamp?: string | null
          status?: string
          student_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "Pass_entry_stamped_by_fkey"
            columns: ["entry_stamped_by"]
            isOneToOne: false
            referencedRelation: "guards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "Pass_exit_stamped_by_fkey"
            columns: ["exit_stamped_by"]
            isOneToOne: false
            referencedRelation: "guards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "Pass_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      rooms: {
        Row: {
          id: string
          residence: string
          room_number: number
        }
        Insert: {
          id?: string
          residence: string
          room_number: number
        }
        Update: {
          id?: string
          residence?: string
          room_number?: number
        }
        Relationships: []
      }
      students: {
        Row: {
          birth_date: number | null
          can_request_pass: boolean
          exempt_reason: string
          first_name: string | null
          id: string
          image: string | null
          is_active: boolean | null
          is_exempt: boolean
          last_name: string | null
          phone_number: string | null
          qr_code: string
          room_id: string
          sex: string | null
          uni_id: string
          worship_trust_level: string | null
          worship_trust_level_assigned_by: string | null
        }
        Insert: {
          birth_date?: number | null
          can_request_pass?: boolean
          exempt_reason: string
          first_name?: string | null
          id: string
          image?: string | null
          is_active?: boolean | null
          is_exempt?: boolean
          last_name?: string | null
          phone_number?: string | null
          qr_code: string
          room_id?: string
          sex?: string | null
          uni_id: string
          worship_trust_level?: string | null
          worship_trust_level_assigned_by?: string | null
        }
        Update: {
          birth_date?: number | null
          can_request_pass?: boolean
          exempt_reason?: string
          first_name?: string | null
          id?: string
          image?: string | null
          is_active?: boolean | null
          is_exempt?: boolean
          last_name?: string | null
          phone_number?: string | null
          qr_code?: string
          room_id?: string
          sex?: string | null
          uni_id?: string
          worship_trust_level?: string | null
          worship_trust_level_assigned_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "Student_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "rooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      DEPRECATED_weekly_worships: {
        Row: {
          end_date: string | null
          id: number
          start_date: string | null
          worship_id: string | null
        }
        Insert: {
          end_date?: string | null
          id?: number
          start_date?: string | null
          worship_id?: string | null
        }
        Update: {
          end_date?: string | null
          id?: number
          start_date?: string | null
          worship_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "WeeklyWorship_worship_id_fkey"
            columns: ["worship_id"]
            isOneToOne: false
            referencedRelation: "worships"
            referencedColumns: ["id"]
          },
        ]
      }
      worship_attendances: {
        Row: {
          attendance_status: string
          exempt_reason: string | null
          id: string
          registered_at: string
          student_id: string
          worship_id: string
        }
        Insert: {
          attendance_status: string
          exempt_reason?: string | null
          id?: string
          registered_at?: string
          student_id: string
          worship_id: string
        }
        Update: {
          attendance_status?: string
          exempt_reason?: string | null
          id?: string
          registered_at?: string
          student_id?: string
          worship_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "WroshipAttendance_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "WroshipAttendance_worship_id_fkey"
            columns: ["worship_id"]
            isOneToOne: false
            referencedRelation: "worships"
            referencedColumns: ["id"]
          },
        ]
      }
      worships: {
        Row: {
          date: string
          full_attendance_rooms: string | null
          hogar_tipo: string
          id: string
          notes: string | null
          registrant_id: string
          registrant_type: string
          status: string | null
          time_of_day: string
          title: string
        }
        Insert: {
          date: string
          full_attendance_rooms?: string | null
          hogar_tipo: string
          id?: string
          notes?: string | null
          registrant_id: string
          registrant_type: string
          status?: string | null
          time_of_day: string
          title: string
        }
        Update: {
          date?: string
          full_attendance_rooms?: string | null
          hogar_tipo?: string
          id?: string
          notes?: string | null
          registrant_id?: string
          registrant_type?: string
          status?: string | null
          time_of_day?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "worships_registrant_id_fkey"
            columns: ["registrant_id"]
            isOneToOne: false
            referencedRelation: "monitors"
            referencedColumns: ["monitor_id"]
          },
        ]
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

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never
