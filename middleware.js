// Bloquea ESTRENO Clase 2 hasta el miércoles 16 de diciembre de 2026, 11:00 a. m. (hora de Venezuela, UTC-4)
const UNLOCK = Date.UTC(2026, 11, 16, 15, 0, 0);

export const config = { matcher: ['/estreno-clase-2', '/estreno-clase-2/:path*'] };

export default function middleware(request) {
  if (Date.now() < UNLOCK) {
    return Response.redirect(new URL('/#estreno', request.url), 307);
  }
}
