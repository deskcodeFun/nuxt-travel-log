// ./server/api/locations.posts.ts
import db from "../db";
import { InsertLocation, location } from "../db/schema";

export default defineEventHandler(async (event) => {
// we check user is log in or not
  if (!event.context.user) {
    throw createError({
      statusCode: 401,
      statusText: "Unauthorized",
    });
  };

  const result = await readValidatedBody(event, InsertLocation.safeParse);
  if (!result.success) {
    throw createError({
      status: 422,
      statusText: "Unauthorize",
    });
  }
  const [created] = await db.insert(location).values({
    ...result.data,
    slug: result.data.name.replaceAll(" ", "-").toLowerCase(),
    userId: event.context.user.id,
  }).returning();
  return created;
});
