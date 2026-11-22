import { useEffect, useState } from 'react'
import { Login } from './Login'
import type { UserDetail } from './types'
import { UserList } from './UserList'

export default function App() {
  //bajo capot
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'),
  )
  const [me, setMe] = useState<UserDetail | null>(null)
  const [sessionMessage, setSessionMessage] = useState<string | null>(null)

  function handleLogout() {
    localStorage.removeItem('token')
    setToken(null)
    setMe(null)
  }

  function handleUnauthorized() {
    handleLogout()
    setSessionMessage('Tu sesión venció')
  }

  function handleLogin(newToken: string) {
    setSessionMessage(null)
    setToken(newToken)
  }

  useEffect(() => {
    if (!token) return

    async function fetchMe() {
      const meRes = await fetch(`${import.meta.env.VITE_API_URL}/user/me/id`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (meRes.status === 401) {
        handleUnauthorized()
        return
      }
      if (!meRes.ok) {
        handleLogout()
        return
      }
      const { id }: { id: number } = await meRes.json()

      const resUser = await fetch(
        `${import.meta.env.VITE_API_URL}/user/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      )
      if (resUser.status === 401) {
        handleUnauthorized()
        return
      }
      if (!resUser.ok) {
        handleLogout()
        return
      }
      const userData: UserDetail = await resUser.json()
      setMe(userData)
    }

    fetchMe()
  }, [token])

  //carroceria
  if (!token) {
    return <Login onLogin={handleLogin} sessionMessage={sessionMessage} />
  }

  const rolesText =
    me && me.roles.length > 0
      ? me.roles.map((r) => r.name).join(', ')
      : 'Sin roles'

  return (
    <>
      <header>
        <strong>Panel de usuarios</strong>
        <h1>
          Hola, {me ? `${me.name} (${rolesText})` : '...'}
        </h1>
        <button type="button" onClick={handleLogout}>
          Cerrar sesion
        </button>
      </header>
      <main>
        <UserList token={token} onUnauthorized={handleUnauthorized} />
      </main>
    </>
  )
}
