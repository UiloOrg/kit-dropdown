<script setup lang="ts">
import {
  resolveOverlayContainer,
  useAnchorStyle,
  useDismiss,
  type Placement,
} from '@uilo/kit-overlay';
import { computed, ref, watch } from 'vue';

import type { DropdownItem, Emits, Props, Slots } from './dropdown.types';

const props = withDefaults(defineProps<Props & { inline?: boolean }>(), {
  items: () => [],
  open: false,
  placement: 'bottom-start',
  label: '',
  inline: false,
  manual: false,
  matchWidth: false,
  block: false,
  panelClass: '',
  panelId: undefined,
  contentRole: 'menu',
  ariaMultiselectable: false,
});
const emit = defineEmits<Emits>();
const targetVersion = ref(0);
const to = computed(() => {
  void targetVersion.value;
  return resolveOverlayContainer('dropdown', props.appendTo);
});
defineSlots<Slots>();

const triggerEl = ref<HTMLElement | null>(null);
const panelEl = ref<HTMLElement | null>(null);
const open = computed(() => props.open);
watch(open, (value) => {
  if (value) targetVersion.value += 1;
});
const groups = computed(() => {
  const result: { label: string; items: { item: DropdownItem; index: number }[] }[] = [];
  props.items.forEach((item, index) => {
    const label = item.group ?? '';
    let group = result.find((entry) => entry.label === label);
    if (!group) {
      group = { label, items: [] };
      result.push(group);
    }
    group.items.push({ item, index });
  });
  return result;
});

const placement = computed<Placement>(() =>
  props.placement.startsWith('top') ? 'top' : props.placement === 'bottom-end' ? 'right' : 'bottom',
);
const style = useAnchorStyle(triggerEl, placement, { version: targetVersion });
const panelStyle = computed(() => {
  if (props.inline) return undefined;
  const base = { ...style.value };
  const width = panelEl.value?.offsetWidth ?? 0;
  if (width && typeof window !== 'undefined') {
    const left = Number.parseFloat(String(base.left ?? '0'));
    const maxLeft = Math.max(8, window.innerWidth - width - 8);
    base.left = `${Math.min(Math.max(8, left), maxLeft)}px`;
  }
  if (props.matchWidth) base.minWidth = `${triggerEl.value?.offsetWidth ?? 0}px`;
  return base;
});

const close = (): void => emit('update:open', false);
const active = computed(() => open.value && !props.inline);
useDismiss({ active, onDismiss: close, ignore: [triggerEl, panelEl] });

const toggle = (): void => emit('update:open', !props.open);

const select = (item: DropdownItem): void => {
  if (item.disabled) return;
  emit('select', item.key);
  close();
};

defineExpose({ trigger: triggerEl, panel: panelEl, isOpen: open, close, toggle });
</script>

<template>
  <span
    ref="triggerEl"
    class="u-dropdown__trigger"
    :class="{ 'is-inline': inline, 'is-block': block }"
    @click="manual ? undefined : toggle()"
  >
    <slot />
  </span>
  <Teleport :to="to" :disabled="inline === true">
    <div
      v-if="open || inline"
      :id="panelId"
      ref="panelEl"
      class="u-dropdown"
      :class="[panelClass, { 'is-inline': inline }]"
      :style="panelStyle"
      :role="contentRole"
      v-bind="{
        ...(label ? { 'aria-label': label } : {}),
        ...(ariaMultiselectable ? { 'aria-multiselectable': 'true' } : {}),
      }"
    >
      <slot v-if="$slots.content" name="content" />
      <template v-else>
        <div
          v-for="group in groups"
          :key="group.label || 'default'"
          class="u-dropdown__group"
          :role="group.label ? 'group' : undefined"
          :aria-label="group.label || undefined"
        >
          <div v-if="group.label" class="u-dropdown__group-label">{{ group.label }}</div>
          <button
            v-for="entry in group.items"
            :key="entry.item.key"
            type="button"
            role="menuitem"
            class="u-dropdown__item"
            :class="{ 'is-danger': entry.item.danger }"
            :disabled="entry.item.disabled"
            @click="select(entry.item)"
          >
            <slot name="item" :item="entry.item" :index="entry.index">
              {{ entry.item.label }}
            </slot>
          </button>
        </div>
      </template>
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

.u-dropdown__trigger.is-block {
  display: flex;
  width: 100%;
}

.u-dropdown__trigger.is-inline {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-bottom: 8px;
}

.u-dropdown.is-inline {
  position: static;
  margin-inline: auto;
  box-shadow: none;
}

.u-dropdown__group {
  display: flex;
  flex-direction: column;
}

.u-dropdown__group-label {
  padding: var(--uilo-space-1) var(--uilo-space-3);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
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
