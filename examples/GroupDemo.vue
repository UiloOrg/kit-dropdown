<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown, type DropdownItem } from '@uilo/kit-dropdown';

const open = ref(false);
const items: DropdownItem[] = [
  { key: 'edit', label: '编辑', group: '操作' },
  { key: 'duplicate', label: '复制', group: '操作' },
  { key: 'archive', label: '归档', group: '危险操作' },
  { key: 'delete', label: '删除', group: '危险操作', danger: true },
];
</script>

<template>
  <UDropdown v-model:open="open" :items="items" label="分组菜单">
    <UButton size="sm">更多</UButton>
    <template #item="{ item }">
      <span class="menu-item" :class="{ 'is-danger': item.danger }">
        {{ item.label }}
        <span v-if="item.danger" class="menu-item__tag">危险</span>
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
