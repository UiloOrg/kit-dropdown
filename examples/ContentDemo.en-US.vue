<script setup lang="ts">
import { ref } from 'vue';

import { UDropdown } from '@uilo/kit-dropdown';

const open = ref(false);
const items = ['Edit', 'Delete'];
</script>

<template>
  <UDropdown
    v-model:open="open"
    manual
    block
    match-width
    panel-class="dropdown-content-demo"
    panel-id="dropdown-content-demo"
    content-role="listbox"
    :aria-multiselectable="false"
  >
    <button type="button" class="trigger" @click="open = !open">Open custom panel</button>
    <template #content>
      <button v-for="item in items" :key="item" type="button" class="item" @click="open = false">
        {{ item }}
      </button>
    </template>
  </UDropdown>
</template>

<style scoped>
.trigger {
  width: 100%;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
}

.item {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  text-align: left;
}

.item:hover {
  background: var(--uilo-color-bg-accent);
}
</style>
