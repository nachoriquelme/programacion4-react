import { useEffect, useState } from 'react';
import type { UserDetail as UserDetailType } from './types';
import { formatCountry, formatRoles, parseErrorDetail } from './utils';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface UserDetailProps {
  token: string;
  selectedId: number | null;
  onUserLoaded?: (user: UserDetailType | null) => void;
  onUnauthorized: () => void;
}

export default function UserDetail({
  token,
  selectedId,
  onUserLoaded,
  onUnauthorized,
}: UserDetailProps) {
  const [user, setUser] = useState<UserDetailType | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedId === null) {
      setUser(null);
      onUserLoaded?.(null);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);

    fetch(`${API_URL}/user/${selectedId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (res.status === 401) {
          onUnauthorized();
          return null;
        }
        if (!res.ok) throw new Error(await parseErrorDetail(res));
        return res.json() as Promise<UserDetailType>;
      })
      .then((data) => {
        if (active && data) {
          setUser(data);
          onUserLoaded?.(data);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setUser(null);
          onUserLoaded?.(null);
          setError(err instanceof Error ? err.message : 'Error al obtener detalle');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, selectedId, onUserLoaded, onUnauthorized]);

  return (
    <section className="card detail-card">
      <h2>Detalle</h2>
      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <div className="error-box">{error}</div>
      ) : user ? (
        <div>
          <p><strong>Nombre:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Edad:</strong> {user.age}</p>
          <p><strong>País:</strong> {formatCountry(user)}</p>
          <p><strong>Roles:</strong> {formatRoles(user.roles)}</p>
        </div>
      ) : (
        <p>Hacé clic en un nombre de la lista para ver su detalle.</p>
      )}
    </section>
  );
}
