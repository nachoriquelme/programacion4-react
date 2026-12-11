import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { UserSummary } from './types';
import { parseErrorDetail } from './utils';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface UserListProps {
  token: string;
  soloMayores: boolean;
  refreshTrigger: number;
  onSelectUser: (id: number) => void;
}

export default function UserList({
  token,
  soloMayores,
  refreshTrigger,
  onSelectUser,
}: UserListProps) {
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const authHeaders = { Authorization: `Bearer ${token}` };

  const loadUsers = useCallback(async (onlyAdults: boolean) => {
    setLoading(true);
    setError(null);
    const endpoint = onlyAdults ? `${API_URL}/user_mayores` : `${API_URL}/user`;
    try {
      const res = await fetch(endpoint, { headers: authHeaders });
      if (!res.ok) throw new Error(await parseErrorDetail(res));
      const data: UserSummary[] = await res.json();
      setUsers(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error inesperado');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    setSearchQuery('');
    void loadUsers(soloMayores);
  }, [loadUsers, soloMayores, refreshTrigger]);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      await loadUsers(soloMayores);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const encoded = encodeURIComponent(trimmed);
      const res = await fetch(`${API_URL}/user/search/${encoded}`, {
        headers: authHeaders,
      });
      if (!res.ok) throw new Error(await parseErrorDetail(res));
      const data: UserSummary[] = await res.json();
      setUsers(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al buscar usuarios');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    setSearchQuery('');
    await loadUsers(soloMayores);
  };

  return (
    <section className="card">
      <h2>Usuarios ({soloMayores ? 'Solo mayores' : 'Todos'})</h2>

      <form onSubmit={handleSearch} className="toolbar">
        <input
          type="text"
          placeholder="Buscar por nombre (ej. ma)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit">Buscar</button>
        <button type="button" className="secondary" onClick={handleClear}>
          Limpiar
        </button>
      </form>

      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <div className="error-box">{error}</div>
      ) : users.length === 0 ? (
        <p>No se encontraron usuarios.</p>
      ) : (
        <ul className="user-list">
          {users.map((u) => (
            <li key={u.id} className="user-item">
              <button
                type="button"
                className="link-btn"
                onClick={() => onSelectUser(u.id)}
              >
                {u.name}
              </button>
              <span>#{u.id}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
