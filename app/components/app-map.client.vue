<!-- ~/components/app-map.client.vue,
 add suffix .client for client side render only
 -->
<script lang="ts" setup>
import { MglMarker } from "@indoorequal/vue-maplibre-gl";

import { CENTER_BANGKOK } from "../../server/utils/constants";

const colorMode = useColorMode();
const mapStore = useMapStore();

const style = computed(() => colorMode.value === "dark"
  ? "/styles/dark.json"
  : "https://tiles.openfreemap.org/styles/liberty");
// const center: [number, number] = [100.5018, 13.7563];
const zoom = 4;

// call init() function in mapStore, that run on client side only
onMounted(() => {
  mapStore.init();
});
</script>

<template>
  <!-- Show map and marker -->
  <ClientOnly>
    <MglMap
      :map-style="style"
      :center="CENTER_BANGKOK"
      :zoom="zoom"
    >
      <MglNavigationControl />
      <!-- iterate marker points -->
      <MglMarker
        v-for="point in mapStore.mapPoints"
        :key="point.id"
        :coordinates="[point.long, point.lat]"
      >
        <template #marker>
          <div class="tooltip  tooltip-top" :data-tip="point.label">
            <Icon
              name="tabler:map-pin-filled"
              size="24"
              class="text-secondary"
            />
          </div>
        </template>
      </MglMarker>
    </MglMap>
  </ClientOnly>
</template>
