import { useEffect, useState } from 'react';
import type { UserSummary } from './types';
import { parseErrorDetail } from './utils';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface UserListProps {
  token: string;
  onSelectUser: (id: number) => void;
}

export default function UserList({ token, onSelectUser }: UserListProps) {
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetch(`${API_URL}/user`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(await parseErrorDetail(res));
        return res.json() as Promise<UserSummary[]>;
      })
      .then((data) => {
        if (active) setUsers(data);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : 'Error inesperado');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  return (
    <section className="card">
      <h2>Usuarios</h2>
      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <div className="error-box">{error}</div>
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
