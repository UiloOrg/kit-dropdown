<script lang="ts">
/**
 * 下拉项。
 * @en Dropdown item.
 */
export interface DropdownItem {
  /**
   * 唯一键。
   * @en Unique key.
   */
  key: string;
  /**
   * 可见文本。
   * @en Visible label.
   */
  label: string;
  /**
   * 是否禁用。
   * @en Whether disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否危险操作。
   * @en Whether danger.
   * @default false
   */
  danger?: boolean;
  /**
   * 是否选中；仅在 `contentRole="listbox"` 时生效。
   * @en Whether selected; only used when `contentRole="listbox"`.
   * @default false
   */
  selected?: boolean;
  /**
   * 分组标题；相同分组标题的菜单项连续渲染。
   * @en Group label; consecutive items with the same label render together.
   */
  group?: string;
}

/** 下拉菜单属性。 */
export interface Props {
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /** 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   * @en Render inline in the document flow for docs or embedded previews. */
  inline?: boolean;
  /**
   * 菜单项。
   * @en Menu item.
   */
  items?: DropdownItem[];
  /**
   * 是否展开。
   * @default false
   */
  open?: boolean;
  /**
   * 对齐方式。
   * @default 'bottom-start'
   */
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  /**
   * 空间不足时是否自动翻转。
   * @en Whether to flip automatically when space is insufficient.
   * @default true
   */
  adaptive?: boolean;
  /** 可访问名称。 */
  label?: string;
  /**
   * 是否由外部控制展开（点击触发元素不自动切换）。
   * @default false
   */
  manual?: boolean;
  /**
   * 面板最小宽度是否与触发元素一致。
   * @default false
   */
  matchWidth?: boolean;
  /**
   * 将面板停靠到视口底部（移动端底部面板）。
   * @en Dock the panel to the viewport bottom for a mobile sheet.
   */
  dock?: 'bottom';
  /**
   * 面板打开时是否锁定页面滚动。
   * @default false
   */
  lockScroll?: boolean;
  /**
   * 触发元素是否占满父级宽度。
   * @default false
   */
  block?: boolean;
  /** 面板附加类名。 */
  panelClass?: string;
  /** 面板 id，用于 aria-controls。 */
  panelId?: string;
  /**
   * 面板语义角色。
   * @default 'menu'
   */
  contentRole?: 'menu' | 'listbox';
  /** 面板是否为多选列表。 */
  ariaMultiselectable?: boolean;
  /**
   * 选中项后是否关闭面板。
   * @en Whether to close the panel after selecting an item.
   * @default true
   */
  closeOnSelect?: boolean;
}

/**
 * 下拉菜单事件。
 * @en Dropdown events.
 */
export interface Emits {
  /** 展开状态变化。 */
  'update:open': [open: boolean];
  /** 选中项。 */
  select: [key: string];
}

/** 下拉菜单插槽。 */
export interface Slots {
  /** 触发元素。 */
  default: () => unknown;
  /** 自定义面板内容；提供时不再渲染 `items`。 */
  content: () => unknown;
  /** 自定义单个菜单项内容；作用域提供当前项与索引。 */
  item: (scope: { item: DropdownItem; index: number }) => unknown;
}

/** 下拉菜单暴露。 */
export interface Expose {
  /** 触发元素。 */
  trigger: HTMLElement | null;
  /** 面板元素。 */
  panel: HTMLElement | null;
  /** 当前是否展开。 */
  isOpen: boolean;
  /** 关闭面板。 */
  close: () => void;
  /** 切换展开状态。 */
  toggle: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { useAnchorStyle, useDismiss, useOverlayContainer, useScrollLock } from '@uilo/kit-overlay';
import { computed, nextTick, ref, watch } from 'vue';

import type { OverlayTarget, Placement } from '@uilo/kit-overlay';

const rawProps = withDefaults(defineProps<Props & { inline?: boolean }>(), {
  appendTo: undefined,
  dock: undefined,
  lockScroll: false,
  items: () => [],
  open: false,
  placement: 'bottom-start',
  adaptive: true,
  label: '',
  inline: false,
  manual: false,
  matchWidth: false,
  block: false,
  panelClass: '',
  panelId: undefined,
  contentRole: 'menu',
  ariaMultiselectable: false,
  closeOnSelect: true,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UDropdown', rawProps);
const targetVersion = ref(0);
const to = useOverlayContainer('dropdown', () => props.appendTo);
defineSlots<Slots>();

const triggerEl = ref<HTMLElement | null>(null);
const panelEl = ref<HTMLElement | null>(null);
const resolvedOpen = computed(() => props.open);
watch(resolvedOpen, (value) => {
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

const resolvedPlacement = computed<Placement>(() =>
  props.placement.startsWith('top') ? 'top' : props.placement === 'bottom-end' ? 'right' : 'bottom',
);
const panelSize = ref({ width: 0, height: 0 });
watch(
  panelEl,
  (element) => {
    if (!element) {
      panelSize.value = { width: 0, height: 0 };
      return;
    }
    const next = { width: element.offsetWidth, height: element.offsetHeight };
    if (next.width !== panelSize.value.width || next.height !== panelSize.value.height) {
      panelSize.value = next;
    }
  },
  { flush: 'post' },
);
const style = useAnchorStyle(triggerEl, resolvedPlacement, {
  version: targetVersion,
  panelSize,
  adaptive: computed(() => props.adaptive),
});
const panelStyle = computed(() => {
  if (props.inline) return undefined;
  if (props.dock === 'bottom') {
    return {
      position: 'fixed',
      top: 'auto',
      right: '0',
      bottom: '0',
      left: '0',
      width: '100%',
      maxWidth: 'calc(100vw - var(--uilo-space-4))',
    };
  }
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
const active = computed(() => resolvedOpen.value && !props.inline);
useScrollLock(computed(() => props.lockScroll && active.value));
useDismiss({ active, onDismiss: close, ignore: [triggerEl, panelEl] });

const toggle = (): void => emit('update:open', !props.open);

const select = (item: DropdownItem): void => {
  if (item.disabled) return;
  emit('select', item.key);
  if (props.closeOnSelect) close();
};

const enabledItems = (): HTMLButtonElement[] => [
  ...(panelEl.value?.querySelectorAll<HTMLButtonElement>('.u-dropdown__item:not(:disabled)') ?? []),
];

const onTriggerKeydown = (event: KeyboardEvent): void => {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  event.preventDefault();
  if (!props.open) emit('update:open', true);
  void nextTick(() => {
    const items = enabledItems();
    (event.key === 'ArrowDown' ? items[0] : items.at(-1))?.focus();
  });
};

const focusByKey = (items: HTMLButtonElement[], key: string, current: number): void => {
  if (key === 'Home') {
    items[0]?.focus();
    return;
  }
  if (key === 'End') {
    items.at(-1)?.focus();
    return;
  }
  if (key !== 'ArrowDown' && key !== 'ArrowUp') return;
  if (current < 0) {
    (key === 'ArrowDown' ? items[0] : items.at(-1))?.focus();
    return;
  }
  const next =
    key === 'ArrowDown'
      ? (current + 1) % items.length
      : (current - 1 + items.length) % items.length;
  items[next]?.focus();
};

const onPanelKeydown = (event: KeyboardEvent): void => {
  const items = enabledItems();
  if (!items.length) return;
  if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
    event.preventDefault();
    focusByKey(items, event.key, items.indexOf(document.activeElement as HTMLButtonElement));
    return;
  }
  if (event.key !== 'Escape') return;
  event.preventDefault();
  event.stopPropagation();
  close();
  triggerEl.value?.querySelector<HTMLElement>('button, [tabindex]')?.focus();
};

watch(resolvedOpen, async (value) => {
  if (!value || props.inline) return;
  await nextTick();
  enabledItems()[0]?.focus();
});

defineExpose({ trigger: triggerEl, panel: panelEl, isOpen: resolvedOpen, close, toggle });
</script>

<template>
  <span
    ref="triggerEl"
    class="u-dropdown__trigger"
    :class="{ 'is-inline': inline, 'is-block': block }"
    @click="manual ? undefined : toggle()"
    @keydown="onTriggerKeydown"
  >
    <slot />
  </span>
  <Teleport :to="to" :disabled="inline === true">
    <div
      v-if="resolvedOpen || inline"
      :id="panelId"
      ref="panelEl"
      class="u-dropdown"
      :class="[panelClass, { 'is-inline': inline, 'is-docked': dock === 'bottom' }]"
      :style="panelStyle"
      :role="contentRole"
      v-bind="{
        ...(label ? { 'aria-label': label } : {}),
        ...(ariaMultiselectable ? { 'aria-multiselectable': 'true' } : {}),
      }"
      @keydown="onPanelKeydown"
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
            :role="contentRole === 'listbox' ? 'option' : 'menuitem'"
            :aria-selected="contentRole === 'listbox' ? Boolean(entry.item.selected) : undefined"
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

.u-dropdown.is-docked .u-dropdown__item {
  justify-content: center;
  text-align: center;
}

.u-dropdown.is-docked {
  max-height: min(80dvh, var(--uilo-size-640));
  padding-bottom: max(var(--uilo-space-2), var(--uilo-safe-area-bottom));
  border-radius: var(--uilo-radius-lg) var(--uilo-radius-lg) 0 0;
  box-shadow: var(--uilo-shadow-lg);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.u-dropdown {
  display: flex;
  flex-direction: column;
  min-width: var(--uilo-size-160);
  max-height: min(70dvh, var(--uilo-size-480));
  padding: var(--uilo-space-1);
  overflow-y: auto;
  overscroll-behavior: contain;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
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
  margin-bottom: var(--uilo-size-8);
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
  min-height: var(--uilo-control-height-touch-min);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font-size: var(--uilo-font-size-13);
  text-align: left;
}

@media (hover: hover) and (pointer: fine) {
  .u-dropdown__item:hover:where(:not(:disabled)) {
    background: var(--uilo-color-bg-accent);
  }
}

.u-dropdown__item.is-danger {
  color: var(--uilo-color-state-danger);
}

.u-dropdown__item:disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}
</style>
