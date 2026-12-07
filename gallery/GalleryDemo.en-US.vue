<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UDropdown } from '@uilo/kit-dropdown';

const items = [
  { key: 'edit', label: 'Edit' },
  { key: 'delete', label: 'Delete', danger: true },
];
</script>

<template>
  <div class="gallery-demo">
    <UDropdown inline :open="true" :items="items" label="More actions">
      <UButton size="sm">More actions</UButton>
    </UDropdown>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: calc(200 * var(--uilo-unit));
  padding: var(--uilo-space-2);
  border-radius: var(--uilo-radius-lg);
  background-color: var(--uilo-color-bg-subtle);
}

.gallery-demo :deep(.u-dropdown__trigger) {
  margin-bottom: var(--uilo-size-6);
}

.gallery-demo :deep(.u-dropdown__trigger .u-button) {
  height: var(--uilo-size-24);
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

.gallery-demo :deep(.u-dropdown) {
  width: calc(142 * var(--uilo-unit));
  padding: var(--uilo-space-1);
  border-radius: var(--uilo-radius-md);
  box-shadow: var(--uilo-shadow-md);
}

.gallery-demo :deep(.u-dropdown__item) {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}
</style>
