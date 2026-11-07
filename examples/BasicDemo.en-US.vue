<script setup lang="ts">
import { ref } from 'vue';

import { UDropdown } from '@uilo/kit-dropdown';

const open = ref(false);
const items = [
  { key: 'edit', label: 'Edit' },
  { key: 'delete', label: 'Delete', danger: true },
];
</script>

<template>
  <UDropdown v-model:open="open" :items="items" label="More actions">
    <button type="button">More</button>
  </UDropdown>
</template>
