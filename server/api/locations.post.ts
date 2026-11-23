// ./server/api/locations.posts.ts
import { InsertLocation } from "../db/schema";

export default defineEventHandler(async (event) => {
  const result = await readValidatedBody(event, InsertLocation.safeParse);
  if (!result.success) {
    return sendError(event, createError({
      status: 422, // fail validate data
      statusText: "Invalid body.",
    }));
  }
  return result.data;
});
