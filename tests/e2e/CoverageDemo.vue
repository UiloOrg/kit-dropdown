<script setup lang="ts">
import { ref } from 'vue';

import { UDropdown, type DropdownItem } from '@uilo/kit-dropdown';

const open = ref(false);
const dockOpen = ref(false);
const selected = ref('');
const items: DropdownItem[] = [
  { key: 'rename', label: '重命名' },
  { key: 'locked', label: '锁定', disabled: true },
  { key: 'remove', label: '移除', danger: true },
];
const dockItems: DropdownItem[] = [
  { key: 'sheet-a', label: '底部项 A' },
  { key: 'sheet-b', label: '底部项 B' },
];

const onSelect = (key: string): void => {
  selected.value = key;
};
</script>

<template>
  <div id="dropdown-coverage">
    <UDropdown v-model:open="open" :items="items" label="覆盖菜单" @select="onSelect">
      <button id="dropdown-coverage-trigger" type="button">覆盖触发</button>
    </UDropdown>
    <p id="dropdown-selected">{{ selected }}</p>
    <UDropdown v-model:open="dockOpen" dock="bottom" :items="dockItems" label="底部菜单">
      <button id="dropdown-dock-trigger" type="button">底部触发</button>
    </UDropdown>
  </div>
</template>
