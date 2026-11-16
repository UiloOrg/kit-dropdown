<script setup lang="ts">
import { UDropdown } from '@uilo/kit-dropdown';

const items = [
  { key: 'open', label: '打开' },
  { key: 'remove', label: '移除', danger: true },
];
</script>

<template>
  <UDropdown inline :items="items" label="操作">
    <span class="gallery-trigger">更多操作</span>
  </UDropdown>
</template>

<style scoped>
.gallery-trigger {
  padding: calc(var(--uilo-space-1) - 1px) calc(var(--uilo-space-2) + 2px);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
