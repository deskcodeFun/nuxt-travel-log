// ./server/api/locations.post.ts

import slugify from "slug";

import db from "../db";
import { findLocationByName, findUniqueSlug } from "../db/queries/location";
import { InsertLocation, location } from "../db/schema";

export default defineEventHandler(async (event) => {
// we check user is log in or not
  if (!event.context.user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Unauthorized",
    });
  };

  const result = await readValidatedBody(event, InsertLocation.safeParse);

  if (!result.success) {
    const statusMessage = result.error.issues.map(issue => `${issue.path.join(".")}: ${issue.message}`).join(", ");
    const data = result.error.issues.reduce((errors, issue) => {
      errors[issue.path.join(".")] = issue.message;
      return errors;
    }, {} as Record<string, string>);

    throw createError({
      statusCode: 422,
      statusMessage,
      data,
    });
  }

  // finding exist location with same name and userId in database
  const existingLocation = await findLocationByName(result.data, event.context.user.id);

  // if existing location with same name and userId found then throw error
  if (existingLocation) {
    return sendError(event, createError({
      statusCode: 409,
      statusMessage: "A Location with this name already exists",
    }));
  }

  // if slug already exist then add nanoid with 5 character to make it unique
  const slug = await findUniqueSlug(slugify(result.data.name));
  if (!slug) {
    throw createError({
      statusCode: 500,
      statusMessage: "Unable to generate a unique location slug",
    });
  }

  try {
    const [created] = await db.insert(location).values({
      ...result.data,
      // slug: result.data.name.replaceAll(" ", "-").toLowerCase(),
      slug,
      userId: event.context.user.id,
    }).returning();
    return created;
  }
  catch (e) {
    const error = e as Error & { code?: string; cause?: Error };
    const fullMessage = `${error.message ?? ""} ${error.cause?.message ?? ""}`;

    if (fullMessage.includes("UNIQUE constraint failed: location.slug")) {
      throw createError({
        statusCode: 409,
        statusMessage: "A Location with this name already exists",
      });
    }
    throw error;
  }
},
);
