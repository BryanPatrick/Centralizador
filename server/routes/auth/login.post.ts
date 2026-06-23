export default defineEventHandler(async (event) => {
  const body = await readBody<{
    email?: string
    password?: string
    redirect?: string
  }>(event)

  const email = body.email?.trim()
  const password = body.password?.trim()
  const redirect = body.redirect?.startsWith('/app') ? body.redirect : '/app/dashboard'

  if (!email || !password) {
    return sendRedirect(event, `/login?error=missing&redirect=${encodeURIComponent(redirect)}`, 302)
  }

  const user = await prisma.user.findUnique({
    where: {
      email
    }
  })

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return sendRedirect(event, `/login?error=invalid&redirect=${encodeURIComponent(redirect)}`, 302)
  }

  setCookie(event, 'centralizador_session', JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  }), {
    httpOnly: false,
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    sameSite: 'lax'
  })

  return sendRedirect(event, redirect, 302)
})
