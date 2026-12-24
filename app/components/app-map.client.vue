<!-- ~/components/app-map.client.vue,
 add suffix .client for client side render only
 -->
<script lang="ts" setup>
const style = "https://demotiles.maplibre.org/style.json";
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
