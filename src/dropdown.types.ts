import type { OverlayTarget } from '@uilo/kit-overlay';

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
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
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
