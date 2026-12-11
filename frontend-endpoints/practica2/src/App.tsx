import { useState } from 'react';
import Login from './Login';
import UserDetail from './UserDetail';
import UserList from './UserList';

const TOKEN_KEY = 'token';

export default function App() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleLoginSuccess = (newToken: string) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setSelectedId(null);
  };

  if (!token) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Práctica 2 — Cargando y Errores</h1>
        <div className="header-actions">
          <button type="button" className="secondary" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <div className="grid">
        <UserList token={token} onSelectUser={setSelectedId} />
        <UserDetail token={token} selectedId={selectedId} />
      </div>
    </main>
  );
}
