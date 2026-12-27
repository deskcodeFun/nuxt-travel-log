<!-- ./aap/pages/dashboard/dashbard.vue -->
<script setup lang="ts">
import SidebarButton from "~/components/sidebar-button.vue";

const isSidebarOpen = ref(true);
const sidebarStore = useSidebarStore();
const locationsStore = useLocationStore();
const route = useRoute();

onMounted(() => {
  isSidebarOpen.value = localStorage.getItem("isSidebarOpen") === "true";
  if (route.path !== "/dashboard") {
    locationsStore.refresh();
  }
});

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value;
  localStorage.setItem("isSidebarOpen", isSidebarOpen.value.toString());
}
</script>

<!-- ./app/pages/dashboard/dashbard.vue  -->
<template>
  <div class="flex-1 flex">
    <!-- sidebar element -->
    <div class="bg-base-100 transition-all duration-900" :class="{ 'w-64': isSidebarOpen, 'w-16': !isSidebarOpen }">
      <!-- icon open / close sidebar -->
      <div
        class="flex p-2 hover: cursor-pointer bg-base-200"
        :class="{ 'justify-center': !isSidebarOpen, 'justify-end': isSidebarOpen }"
        @click="toggleSidebar"
      >
        <Icon
          v-if="isSidebarOpen"
          name="tabler:chevron-left"
          size="32"
        />
        <Icon
          v-else
          name="tabler:chevron-right"
          size="32"
        />
      </div>
      <!-- each button in sidebar -->
      <div class="flex flex-col">
        <SidebarButton
          :show-label="isSidebarOpen"
          label="Locations"
          icon="tabler:map"
          href="/dashboard"
        />
        <SidebarButton
          :show-label="isSidebarOpen"
          label="Add Location"
          icon="tabler:circle-plus-filled"
          href="/dashboard/add-location"
        />
        <!-- show each location in sidebar -->
        <div v-if="sidebarStore.loading || sidebarStore.sidebarItems.length" class="divider" />
        <!-- wrapper for element skeletion -->
        <ClientOnly>
          <div v-if="sidebarStore.loading" class="px-4">
            <div class="skeleton h-8 w-full" />
          </div>
          <div v-if="sidebarStore.loading || sidebarStore.sidebarItems.length" class="flex flex-col">
            <SidebarButton
              v-for="item in sidebarStore.sidebarItems"
              :key="item.id"
              :show-label="isSidebarOpen"
              :label="item.label"
              :icon="item.icon"
              :href="item.href"
            />
          </div>
        </ClientOnly>
        <div class="divider" />
        <SidebarButton
          :show-label="isSidebarOpen"
          label="Sign Out"
          icon="tabler:logout-2"
          href="/sign-out"
        />
      </div>
    </div>

    <!-- content element -->
    <div class="flex-1 flex flex-col">
      <NuxtPage />
      <ClientOnly>
        <AppMap />
      </ClientOnly>
    </div>
  </div>
</template>
