<!-- eslint-disable no-console -->
<!-- ./app/pages/dashboard/add-location.vue -->
<script setup lang="ts">
import { InsertLocation } from "~~/server/db/schema";

const router = useRouter();
const { handleSubmit, errors, meta } = useForm({
  validationSchema: toTypedSchema(InsertLocation),
});

const onSubmit = handleSubmit(async (values) => {
  try {
    const inserted = await $fetch("/api/locations", {
      method: "post",
      body: values,
    });
    console.log(inserted);
  }
  catch (e) {
    const error = e as Error;
    console.log(error);
  }
});
onBeforeRouteLeave(() => {
  if (meta.value.dirty) {
    // eslint-disable-next-line no-alert
    const confirm = window.confirm("Are you sure you want to leave? All unsaved changes will be lost");
    if (!confirm) {
      return false;
    }
  }
  return true;
});
</script>

<template>
  <div class="container max-w-md mx-auto">
    <div class="text-lg">
      <h1 class="my-4">
        Add Location
      </h1>
      <p class="text-sm my-4">
        A location is a place you have traveled or will travel to. It can be a city, country, state or point of interest. You can add specific times you visited this location after adding it.
      </p>
    </div>
    <form class="flex flex-col gap-2" @submit.prevent="onSubmit">
      <!-- input section -->
      <FormField name="name" label="Name" :error="errors.name" />
      <FormField
        name="description"
        label="Description"
        type="textarea"
        :error="errors.description"
      />
      <FormField
        name="lat"
        label="Latitude"
        type="number"
        :error="errors.lat"
      />
      <FormField
        name="long"
        label="Longtitude"
        type="number"
        :error="errors.long"
      />

      <!-- Submit section -->
      <div class="flex justify-end gap-4">
        <button type="button" class="btn btn-outline" @click="router.back()">
          <Icon name="tabler:arrow-left" size="24" />
          Cancel
        </button>
        <button type="submit" class="btn btn-primary">
          Add
          <Icon name="tabler:circle-plus-filled" size="24" />
        </button>
      </div>
    </form>
  </div>
</template>
