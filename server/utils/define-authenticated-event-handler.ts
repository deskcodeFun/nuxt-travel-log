// ./server/utils/define-authenticated-event-handler.ts
import type { H3Event, H3EventContext } from "h3";

import type { UserWithId } from "../auth";

// override type of event
type AuthenticatedEvent = H3Event & {
  context: H3EventContext & {
    user: UserWithId;
  };

};

export default function definedAuthentiatedEventHandler<T>(handler: (event: AuthenticatedEvent) => T) {
  return defineEventHandler(async (event) => {
    // check if the user not authenticated return 401 Unauthorized error
    if (!event.context.user) {
      return sendError(event, createError({
        statusCode: 401,
        statusMessage: "Unauthorized",
      }));
    }
    // if the user is authenticated return the event
    return handler(event as AuthenticatedEvent);
  });
}
