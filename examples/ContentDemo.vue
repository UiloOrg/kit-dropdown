<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown } from '@uilo/kit-dropdown';

const open = ref(false);
const items = ['编辑', '删除'];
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
    <UButton block variant="secondary" @click="open = !open">打开自定义面板</UButton>
    <template #content>
      <UButton v-for="item in items" :key="item" block variant="ghost" @click="open = false">
        {{ item }}
      </UButton>
    </template>
  </UDropdown>
</template>
