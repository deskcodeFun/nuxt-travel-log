// ./server/utils/map.ts
// import type { MapPoint } from "~~/server/utils/types";

export const useMapStore = defineStore("useMapStore", () => {
  const mapPoints = ref<MapPoint[]>([]);

  return {
    mapPoints,
  };
});
