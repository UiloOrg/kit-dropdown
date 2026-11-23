<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown, type DropdownItem } from '@uilo/kit-dropdown';

const open = ref(false);
const items: DropdownItem[] = [
  { key: 'edit', label: 'Edit', group: 'Actions' },
  { key: 'duplicate', label: 'Duplicate', group: 'Actions' },
  { key: 'archive', label: 'Archive', group: 'Danger zone' },
  { key: 'delete', label: 'Delete', group: 'Danger zone', danger: true },
];
</script>

<template>
  <UDropdown v-model:open="open" :items="items" label="Grouped menu">
    <UButton size="sm">More</UButton>
    <template #item="{ item }">
      <span class="menu-item" :class="{ 'is-danger': item.danger }">
        {{ item.label }}
        <span v-if="item.danger" class="menu-item__tag">Danger</span>
      </span>
    </template>
  </UDropdown>
</template>

<style scoped>
.menu-item {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.menu-item__tag {
  padding: 0 var(--uilo-space-1);
  border-radius: var(--uilo-radius-xs);
  background: var(--uilo-color-state-danger);
  color: var(--uilo-color-text-inverse);
  font-size: var(--uilo-font-size-12);
}
</style>
