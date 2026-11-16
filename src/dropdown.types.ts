import type { OverlayTarget } from '@uilo/kit-overlay';

/** 下拉项。 */
export interface DropdownItem {
  /** 唯一键。 */
  key: string;
  /** 可见文本。 */
  label: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否危险操作。
   * @default false
   */
  danger?: boolean;
}

/** 下拉菜单属性。 */
export interface Props {
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /** 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   * @en Render inline in the document flow for docs or embedded previews. */
  inline?: boolean;
  /** 菜单项。 */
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
  placement?: 'bottom-start' | 'bottom-end';
  /** 可访问名称。 */
  label?: string;
}

/** 下拉菜单事件。 */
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
}
