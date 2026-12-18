// ./server/api/locations.get.ts
import { findLocations } from "../db/queries/location";
import defineAuthenticatedEventHandler from "../utils/define-authenticated-event-handler";

export default defineAuthenticatedEventHandler(async (event) => {
  // test add lag 2 seconds
  // await new Promise(resolve => setTimeout(resolve, 2000));
  return findLocations(event.context.user.id);
});
