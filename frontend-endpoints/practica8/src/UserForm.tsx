import { useState } from 'react';
import type { FormEvent } from 'react';
import type { CreateUserPayload } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface UserFormProps {
  token: string;
  onUserCreated: () => void;
  onUnauthorized: () => void;
}

export default function UserForm({
  token,
  onUserCreated,
  onUnauthorized,
}: UserFormProps) {
  const [name, setName] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [countryId, setCountryId] = useState<string>('1');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setSubmitting(true);

    const payload: CreateUserPayload = {
      name: name.trim(),
      age: Number(age),
      email: email.trim(),
      password,
      country_id: Number(countryId),
    };

    try {
      const res = await fetch(`${API_URL}/user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const msg =
          typeof data?.detail === 'string'
            ? data.detail
            : data?.detail
              ? JSON.stringify(data.detail)
              : `Error HTTP ${res.status}`;
        throw new Error(msg);
      }

      const apiMsg =
        typeof data === 'string'
          ? data
          : data?.message ?? JSON.stringify(data);
      setMessage(apiMsg);
      setName('');
      setAge('');
      setEmail('');
      setPassword('');
      setCountryId('1');
      onUserCreated();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al crear usuario');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card">
      <h2>Alta de Usuario</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="create-name">Nombre</label>
          <input
            id="create-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="create-age">Edad</label>
          <input
            id="create-age"
            type="number"
            required
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="create-email">Email</label>
          <input
            id="create-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="create-password">Contraseña</label>
          <input
            id="create-password"
            type="password"
            minLength={4}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="create-country">País</label>
          <select
            id="create-country"
            value={countryId}
            onChange={(e) => setCountryId(e.target.value)}
          >
            <option value="1">Argentina</option>
            <option value="2">Brasil</option>
          </select>
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? 'Enviando...' : 'Crear usuario'}
        </button>
      </form>

      {message && <div className="status-msg">{message}</div>}
      {error && <div className="error-box">{error}</div>}
    </section>
  );
}
