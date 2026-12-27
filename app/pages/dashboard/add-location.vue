<!-- eslint-disable no-console -->
<!-- ./app/pages/dashboard/add-location.vue -->
<script setup lang="ts">
import type { FetchError } from "ofetch";

import { InsertLocation } from "~~/server/db/schema";

const router = useRouter();
const loading = ref(false);
const submitError = ref("");
const submitted = ref(false);
const { $csrfFetch } = useNuxtApp();

const { handleSubmit, errors, meta, setErrors } = useForm({
  validationSchema: toTypedSchema(InsertLocation),
});

const onSubmit = handleSubmit(async (values) => {
  try {
    submitError.value = "";
    loading.value = true;
    await $csrfFetch("/api/locations", {
      method: "post",
      body: values,
    });
    submitted.value = true;
    navigateTo("/dashboard");
  }
  catch (e) {
    const error = e as FetchError;
    if (error.data?.data) {
      setErrors(error.data.data);
    }
    submitError.value = error.data?.statusMessage || error.statusMessage || "An unexpected error occurred";
  }
  finally {
    loading.value = false;
  }
});

onBeforeRouteLeave(() => {
  if (!submitted.value && meta.value.dirty) {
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
    <!-- Show error message from DaisyUI -->
    <div
      v-if="submitError"
      role="alert"
      class="alert alert-error"
    >
      <Icon name="akar-icons:triangle-alert" size="24" />
      <span>{{ `ERROR: ${submitError}` }}</span>
    </div>
    <form
      class="flex flex-col gap-2"
      :disabled="loading"
      @submit.prevent="onSubmit"
    >
      <!-- input section -->
      <FormField
        name="name"
        label="Name"
        :error="errors.name"
        :disabled="loading"
      />
      <FormField
        name="description"
        label="Description"
        type="textarea"
        :error="errors.description"
        :disabled="loading"
      />
      <FormField
        name="lat"
        label="Latitude"
        type="number"
        :error="errors.lat"
        :disabled="loading"
      />
      <FormField
        name="long"
        label="Longtitude"
        type="number"
        :error="errors.long"
        :disabled="loading"
      />

      <!-- Submit section -->
      <div class="flex justify-end gap-4">
        <button
          type="button"
          class="btn btn-outline"
          :disabled="loading"
          @click="router.back()"
        >
          <Icon name="tabler:arrow-left" size="24" />
          Cancel
        </button>
        <button
          type="submit"
          class="btn btn-primary"
          :disabled="loading"
        >
          Add
          <span v-if="loading" class="loading loading-spinner loading-md" />
          <Icon
            v-else
            name="tabler:circle-plus-filled"
            size="24"
          />
        </button>
      </div>
    </form>
  </div>
</template>
