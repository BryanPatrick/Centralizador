interface AuthUser {
  id?: string
  name: string
  email: string
  role: string
}

export const useAuthStore = defineStore('auth', () => {
  const session = useCookie<AuthUser | null>('centralizador_session', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    sameSite: 'lax'
  })

  const user = computed(() => session.value)
  const isAuthenticated = computed(() => Boolean(session.value))

  function login(email: string, password: string) {
    if (!email || !password) {
      return false
    }

    session.value = {
      name: 'Bryan Patrick',
      email,
      role: 'Administrador'
    }

    return true
  }

  function logout() {
    session.value = null
  }

  return {
    user,
    isAuthenticated,
    login,
    logout
  }
})
