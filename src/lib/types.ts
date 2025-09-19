export interface PassType{
  id: string;
  student_id: string;
  requested_timestamp: string;
  status: string;
  resolved_by: string;
  resolved_reason: string | null;
  resolved_timestamp: string | null;
  overridden: boolean;
  overridden_by: string | null;
  overridden_timestamp: string | null;
  overridden_reason: string | null;
  exit_timestamp: string | null;
  exit_stamped_by: string | null;
  entry_timestamp: string | null;
  entry_stamped_by: string | null;
  entry_observation: string | null;
  reason: string | null;
  exit_denied_timestamp: string | null;
  exit_denied_by: string | null;
  exit_denied_reason: string | null;
  type: string;
  special_pass_end_date: string | null;
  special_pass_type: string | null;
  residence: string | null;
}

export interface StudentType {
  id: string;
  uni_id: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  worship_trust_level: string;
  worship_trust_level_assign_by: string;
  birth_date: string;
  sex: string;
  room_id: string;
  is_active: boolean;
  is_exempt: boolean;
  can_request_pass: boolean;
  exempt_reason: string;
  qr_code: string;
  image: string;
}
export interface UserMetadata {
  birth_date: string;
  first_name: string;
  image: string;
  last_name: string;
  phone_number: string;
  residence: string;
  room_number: number;
  role: string;
  sex: string;
  uni_id: string;
}

export interface Metadata {
  id: string;
  aud: string;
  role: string;
  email: string;
  email_confirmed_at: string;
  invited_at: string;
  phone: string;
  confirmed_at: string;
  last_sign_in_at: string;
  app_metadata: {
    provider: string;
    providers: string[];
  };
  user_metadata: UserMetadata;
  identities: Array<{
    identity_id: string;
    id: string;
    user_id: string;
    identity_data: {
      email: string;
      email_verified: boolean;
      phone_verified: boolean;
      sub: string;
    };
    provider: string;
    last_sign_in_at: string;
    created_at: string;
    updated_at: string;
    email: string;
  }>;
  created_at: string;
  updated_at: string;
  is_anonymous: boolean;
}

export interface SessionUser {
  access_token: string;
  token_type: string;
  expires_in: number;
  expires_at: number;
  refresh_token: string;
  user: Metadata;
}

export interface StoredSession {
  user: {
    id: string;
    user_metadata: {
      role: string;
    };
  };
}