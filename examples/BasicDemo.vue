<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown } from '@uilo/kit-dropdown';

const open = ref(false);
const items = [
  { key: 'edit', label: '编辑' },
  { key: 'delete', label: '删除', danger: true },
];
</script>

<template>
  <UDropdown v-model:open="open" :items="items" label="更多操作">
    <UButton size="sm">更多</UButton>
  </UDropdown>
</template>
