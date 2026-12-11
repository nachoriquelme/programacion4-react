import { useEffect, useState } from 'react';
import type { UserDetail as UserDetailType } from './types';
import { formatCountry, formatRoles } from './utils';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface UserDetailProps {
  token: string;
  selectedId: number | null;
}

export default function UserDetail({ token, selectedId }: UserDetailProps) {
  const [user, setUser] = useState<UserDetailType | null>(null);

  useEffect(() => {
    if (selectedId === null) return;
    fetch(`${API_URL}/user/${selectedId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data: UserDetailType) => setUser(data))
      .catch((err) => console.error('Error al cargar detalle:', err));
  }, [token, selectedId]);

  return (
    <section className="card">
      <h2>Detalle</h2>
      {user ? (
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
