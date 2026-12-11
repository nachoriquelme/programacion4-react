import { useEffect, useState } from 'react';
import type { UserSummary } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface UserListProps {
  token: string;
  onSelectUser: (id: number) => void;
}

export default function UserList({ token, onSelectUser }: UserListProps) {
  const [users, setUsers] = useState<UserSummary[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/user`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data: UserSummary[]) => setUsers(data))
      .catch((err) => console.error('Error al cargar usuarios:', err));
  }, [token]);

  return (
    <section className="card">
      <h2>Usuarios</h2>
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
    </section>
  );
}
