<!-- ./app/pages/dashboard/index.vue -->
<script setup lang="ts">
const { data, status } = await useFetch("/api/locations", {
  lazy: true,
});

// import the sidebar store
const sidebarStore = useSidebarStore();

watchEffect(() => {
  if (data.value) {
    sidebarStore.loading = false;
    sidebarStore.sidebarItems = data.value.map(location => ({
      id: `location-${location.id}`,
      label: location.name,
      icon: "tabler:map-pin-filled",
      href: `/dashboard/location/${location.id}`,
    }));
  }

  sidebarStore.loading = status.value === "pending";
});
</script>

<template>
  <div class="p-4">
    <h2 class="text-2xl">
      Locations
    </h2>
    <div v-if="status === 'pending'" class="flex justify-center items-center h-40">
      <span class="loading loading-spinner loading-xl" />
    </div>
    <!-- container for location cards -->
    <div v-else-if="data && data.length > 0" class="flex flex-wrap mt-4 gap-2">
      <!-- location card -->
      <div
        v-for="location in data"
        :key="location.id"
        class="card card-compact bg-base-300 h-40 w-72"
      >
        <!-- body card -->
        <div class="card-body">
          <h3 class="text-xl">
            {{ location.name }}
          </h3>
          <p>
            {{ location.description }}
          </p>
        </div>
      </div>
    </div>
    <div v-else class="flex flex-col gap-2 mt-4">
      <p>Add a location to get started</p>
      <NuxtLink to="/dashboard/add-location" class="btn btn-primary w-40">
        Add Location
        <Icon
          name="tabler:circle-plus-filled"
          size="24"
        />
      </nuxtlink>
    </div>
  </div>
</template>
