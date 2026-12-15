// ./server/utils/define-authenticated-event-handler.ts
import type { EventHandler } from "h3";

export default function definedAuthentiatedEventHandler(handler: EventHandler) {
  return defineEventHandler(async (event) => {
    // check if the user not authenticated return 401 Unauthorized error
    if (!event.context.user) {
      return sendError(event, createError({
        statusCode: 401,
        statusMessage: "Unauthorized",
      }));
    }
    // if the user is authenticated return the event
    return handler(event);
  });
}
