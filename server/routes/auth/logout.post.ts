export default defineEventHandler((event) => {
  deleteCookie(event, 'centralizador_session', {
    path: '/'
  })

  return sendRedirect(event, '/login', 302)
})
