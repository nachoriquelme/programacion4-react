import { useState } from 'react';
import Login from './Login';
import UserDetail from './UserDetail';
import UserForm from './UserForm';
import UserList from './UserList';
import type { UserDetail as UserDetailType } from './types';
import { formatRoles } from './utils';

const TOKEN_KEY = 'token';

export default function App() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserDetailType | null>(null);
  const [soloMayores, setSoloMayores] = useState<boolean>(false);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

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
          <h1>Práctica 7 — Borrar Usuario</h1>
          <p>Hola, Martina ({currentRolesLabel})</p>
        </div>
        <div className="header-actions">
          <button type="button" onClick={() => setSoloMayores((prev) => !prev)}>
            {soloMayores ? 'Solo mayores' : 'Todos'}
          </button>
          <button type="button" className="secondary" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <div className="grid">
        <UserList
          token={token}
          soloMayores={soloMayores}
          refreshTrigger={refreshTrigger}
          selectedId={selectedId}
          onSelectUser={setSelectedId}
          onUserDeleted={() => {
            setSelectedId(null);
            setSelectedUser(null);
          }}
        />

        <div>
          <UserDetail token={token} selectedId={selectedId} onUserLoaded={setSelectedUser} />
          <UserForm token={token} onUserCreated={() => setRefreshTrigger((n) => n + 1)} />
        </div>
      </div>
    </main>
  );
}
