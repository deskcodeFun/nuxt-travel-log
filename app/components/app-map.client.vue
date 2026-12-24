<!-- ~/components/app-map.client.vue,
 add suffix .client for client side render only
 -->
<script lang="ts" setup>
// style form openfreemap.org/quick_start, choose Libery
// const style = "https://tiles.openfreemap.org/styles/liberty";
const style = "/styles/dark.json";
const center: [number, number] = [-1.559482, 47.21322];
const zoom = 8;
</script>

<template>
  <ClientOnly>
    <MglMap
      :map-style="style"
      :center="center"
      :zoom="zoom"
    >
      <MglNavigationControl />
    </MglMap>
  </ClientOnly>
</template>
