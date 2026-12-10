// ./server/db/queries/location.ts

import { and, eq } from "drizzle-orm";

import type { InsertLocation } from "../schema";

import db from "../index";
import { location } from "../schema";

export async function findLocationByName(existing: InsertLocation, userId: number) {
  return db.query.location.findFirst({
    where: and(
      eq(location.name, existing.name),
      eq(location.userId, userId),
    ),
  });
}
