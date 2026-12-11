export interface RoleItem {
  id?: number;
  name?: string;
}

export type RoleEntry = string | RoleItem;

export interface CountryInfo {
  id?: number;
  name?: string;
}

export interface UserSummary {
  id: number;
  name: string;
}

export interface UserDetail extends UserSummary {
  email: string;
  age: number;
  country_id?: number;
  country?: string | CountryInfo;
  country_name?: string;
  roles?: RoleEntry[];
}

export interface CreateUserPayload {
  name: string;
  age: number;
  email: string;
  password: string;
  country_id: number;
}
