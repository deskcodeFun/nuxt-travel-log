// ./server/middleware/auth.ts

import { auth } from "../auth";

export default defineEventHandler(async (event) => {
  const session = await auth.api.getSession({
    headers: event.headers,
  });

  event.context.user = session?.user
    ? {
        ...session.user,
        id: Number(session.user.id),
      }
    : undefined;

  if (event.path.startsWith("/dashboard") && !session) {
    if (!session) {
      return sendRedirect(event, "/", 302);
    }
  }
});
