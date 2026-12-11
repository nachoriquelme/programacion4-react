import { useState } from 'react';
import Login from './Login';
import UserDetail from './UserDetail';
import UserList from './UserList';
import type { UserDetail as UserDetailType } from './types';
import { formatRoles } from './utils';

const TOKEN_KEY = 'token';

export default function App() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserDetailType | null>(null);

  const handleLoginSuccess = (newToken: string) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setSelectedId(null);
    setSelectedUser(null);
  };

  if (!token) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  const currentRolesLabel =
    selectedUser?.roles && selectedUser.roles.length > 0
      ? formatRoles(selectedUser.roles)
      : 'ADMIN';

  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>Práctica 4 — Mis Roles</h1>
          <p>Hola, Martina ({currentRolesLabel})</p>
        </div>
        <div className="header-actions">
          <button type="button" className="secondary" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <div className="grid">
        <UserList token={token} onSelectUser={setSelectedId} />
        <UserDetail token={token} selectedId={selectedId} onUserLoaded={setSelectedUser} />
      </div>
    </main>
  );
}
