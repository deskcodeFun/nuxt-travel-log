// ./app/stores/sidebar.ts
// this store is keep track of the sidebar items
export type SidebarItem = {
  id: string;
  label: string;
  icon: string;
  href: string;
};

export const useSidebarStore = defineStore("useSidebarStore", () => {
  const sidebarItems = ref<SidebarItem[]>([]);
  const loading = ref(false);

  return {
    sidebarItems,
    loading,
  };
});
