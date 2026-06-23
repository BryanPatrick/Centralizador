export default defineEventHandler(async (event) => {
  const body = await readBody<{
    name?: string
    email?: string
    password?: string
    passwordConfirmation?: string
    redirect?: string
  }>(event)

  const name = body.name?.trim()
  const email = body.email?.trim().toLowerCase()
  const password = body.password?.trim()
  const passwordConfirmation = body.passwordConfirmation?.trim()
  const redirect = body.redirect?.startsWith('/app') ? body.redirect : '/app/dashboard'

  if (!name || !email || !password || !passwordConfirmation) {
    return sendRedirect(event, `/cadastro?error=missing&redirect=${encodeURIComponent(redirect)}`, 302)
  }

  if (password.length < 8) {
    return sendRedirect(event, `/cadastro?error=password&redirect=${encodeURIComponent(redirect)}`, 302)
  }

  if (password !== passwordConfirmation) {
    return sendRedirect(event, `/cadastro?error=confirmation&redirect=${encodeURIComponent(redirect)}`, 302)
  }

  const existingAdmin = await prisma.user.findFirst({
    where: {
      role: 'ADMIN'
    }
  })

  if (existingAdmin) {
    return sendRedirect(event, `/cadastro?error=exists&redirect=${encodeURIComponent(redirect)}`, 302)
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hashPassword(password),
      role: 'ADMIN'
    }
  })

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
