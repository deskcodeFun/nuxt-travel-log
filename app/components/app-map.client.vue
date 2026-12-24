<!-- ~/components/app-map.client.vue,
 add suffix .client for client side render only
 -->
<script lang="ts" setup>
import { CENTER_BANGKOK } from "../../server/utils/constants";

const colorMode = useColorMode();
const style = computed(() => colorMode.value === "dark"
  ? "/styles/dark.json"
  : "https://tiles.openfreemap.org/styles/liberty");
// const center: [number, number] = [100.5018, 13.7563];
const zoom = 4;
</script>

<template>
  <ClientOnly>
    <MglMap
      :map-style="style"
      :center="CENTER_BANGKOK"
      :zoom="zoom"
    >
      <MglNavigationControl />
    </MglMap>
  </ClientOnly>
</template>
