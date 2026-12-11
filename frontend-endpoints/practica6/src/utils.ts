import type { RoleEntry, UserDetail } from './types';

export function formatCountry(user: UserDetail): string {
  if (typeof user.country === 'string' && user.country.trim()) {
    return user.country;
  }
  if (user.country && typeof user.country === 'object' && user.country.name) {
    return user.country.name;
  }
  if (user.country_name) {
    return user.country_name;
  }
  if (user.country_id === 1) return 'Argentina (1)';
  if (user.country_id === 2) return 'Brasil (2)';
  return user.country_id !== undefined ? `País ID ${user.country_id}` : 'No especificado';
}

export function formatRoles(roles?: RoleEntry[]): string {
  if (!roles || roles.length === 0) return 'Sin roles';
  return roles
    .map((role) => (typeof role === 'string' ? role : role.name ?? ''))
    .filter(Boolean)
    .join(', ');
}

export async function parseErrorDetail(res: Response): Promise<string> {
  try {
    const data = await res.json();
    if (typeof data?.detail === 'string') return data.detail;
    if (data?.detail) return JSON.stringify(data.detail);
  } catch {
    // ignore json parse error
  }
  return res.statusText || `Error HTTP ${res.status}`;
}
