<!-- ./app/components/form-field.vue -->
<script setup lang="ts">
const props = defineProps<{
  name: string;
  label: string;
  error?: string;
  type?: "text" | "textarea" | "number";
  disabled?: boolean;
}>();
</script>

<template>
  <fieldset class="fieldset">
    <legend class="fieldset-legend">
      {{ props.label }}
    </legend>
    <!-- <Field is come from vee-validate library -->
    <Field
      :as="type === 'textarea' ? 'textarea' : 'input'"
      :name="props.name"
      :type="type === 'textarea' ? undefined : type || 'text' "
      :disabled="disabled"
      class="w-full"
      placeholder="Type here"
      :class="{
        'input-error': props.error,
        'input': type !== 'textarea',
        'textarea': type === 'textarea',
      }"
    />
    <!-- this use for display any validation messages -->
    <p v-if="props.error" class="label text-error">
      {{ props.error }}
    </p>
  </fieldset>
</template>
