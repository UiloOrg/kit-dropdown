<script setup lang="ts">
import { resolveOverlayContainer, useAnchorStyle, useDismiss } from '@uilo/kit-overlay';
import { computed, ref } from 'vue';

import type { DropdownItem, Emits, Props, Slots } from './dropdown.types';

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  open: false,
  placement: 'bottom-start',
  label: '',
});
const emit = defineEmits<Emits>();
const to = computed(() => resolveOverlayContainer('dropdown', props.appendTo));
defineSlots<Slots>();

const triggerEl = ref<HTMLElement | null>(null);
const panelEl = ref<HTMLElement | null>(null);
const open = computed(() => props.open);
const placement = computed(() => (props.placement === 'bottom-end' ? 'right' : 'bottom'));
const style = useAnchorStyle(triggerEl, placement);

const close = (): void => emit('update:open', false);
useDismiss({ active: open, onDismiss: close, ignore: [triggerEl, panelEl] });

const toggle = (): void => emit('update:open', !props.open);

const select = (item: DropdownItem): void => {
  if (item.disabled) return;
  emit('select', item.key);
  close();
};
</script>

<template>
  <span ref="triggerEl" class="u-dropdown__trigger" @click="toggle">
    <slot />
  </span>
  <Teleport :to="to">
    <div
      v-if="open"
      ref="panelEl"
      class="u-dropdown"
      :style="style"
      role="menu"
      :aria-label="label || undefined"
    >
      <button
        v-for="item in items"
        :key="item.key"
        type="button"
        role="menuitem"
        class="u-dropdown__item"
        :class="{ 'is-danger': item.danger }"
        :disabled="item.disabled"
        @click="select(item)"
      >
        {{ item.label }}
      </button>
    </div>
  </Teleport>
</template>

<style scoped>
.u-dropdown__trigger {
  display: inline-flex;
}

.u-dropdown {
  display: flex;
  flex-direction: column;
  min-width: 160px;
  padding: var(--uilo-space-1);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
}

.u-dropdown__item {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font-size: var(--uilo-font-size-13);
  text-align: left;
}

.u-dropdown__item:hover:where(:not(:disabled)) {
  background: var(--uilo-color-bg-accent);
}

.u-dropdown__item.is-danger {
  color: var(--uilo-color-state-danger);
}

.u-dropdown__item:disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-dropdown__item:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
