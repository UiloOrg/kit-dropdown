# UDropdown 下拉菜单

[English](https://github.com/UiloOrg/kit-dropdown/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

触发器展开的操作菜单。

- 分类：浮层
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-dropdown](https://github.com/UiloOrg/kit-dropdown)

## 安装

```bash
pnpm add @uilo/kit-dropdown
```

## 使用

```vue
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
```

## 示例

- `BasicDemo.vue`：基础用法
- `ContentDemo.vue`：自定义面板
- `GroupDemo.vue`：分组菜单

## API

### 属性

| 属性                   | 类型                                                         | 默认值           | 说明                                           |
| ---------------------- | ------------------------------------------------------------ | ---------------- | ---------------------------------------------- |
| `appendTo?`            | `OverlayTarget`                                              | `—`              | 挂载位置；默认使用全局 overlay 容器。          |
| `inline?`              | `boolean`                                                    | `false`          | 内联渲染在文档流中，用于文档或嵌入式预览。     |
| `items?`               | `DropdownItem[]`                                             | `—`              | 菜单项。                                       |
| `open?`                | `boolean`                                                    | `false`          | 是否展开。                                     |
| `placement?`           | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end'` | `'bottom-start'` | 对齐方式。                                     |
| `label?`               | `string`                                                     | `—`              | 可访问名称。                                   |
| `manual?`              | `boolean`                                                    | `false`          | 是否由外部控制展开（点击触发元素不自动切换）。 |
| `matchWidth?`          | `boolean`                                                    | `false`          | 面板最小宽度是否与触发元素一致。               |
| `block?`               | `boolean`                                                    | `false`          | 触发元素是否占满父级宽度。                     |
| `panelClass?`          | `string`                                                     | `—`              | 面板附加类名。                                 |
| `panelId?`             | `string`                                                     | `—`              | 面板 id，用于 aria-controls。                  |
| `contentRole?`         | `'menu' \| 'listbox'`                                        | `'menu'`         | 面板语义角色。                                 |
| `ariaMultiselectable?` | `boolean`                                                    | `—`              | 面板是否为多选列表。                           |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 展开状态变化。 |
| `select`      | `[key: string]`   | 选中项。       |

### 实例方法

| 方法      | 类型                  | 说明           |
| --------- | --------------------- | -------------- |
| `trigger` | `HTMLElement \| null` | 触发元素。     |
| `panel`   | `HTMLElement \| null` | 面板元素。     |
| `isOpen`  | `boolean`             | 当前是否展开。 |
| `close`   | `() => void`          | 关闭面板。     |
| `toggle`  | `() => void`          | 切换展开状态。 |

### 插槽

| 插槽      | 参数                                    | 说明                                           |
| --------- | --------------------------------------- | ---------------------------------------------- |
| `default` | —                                       | 触发元素。                                     |
| `content` | —                                       | 自定义面板内容；提供时不再渲染 `items`。       |
| `item`    | `item: DropdownItem`<br>`index: number` | 自定义单个菜单项内容；作用域提供当前项与索引。 |

### 类型定义

#### `DropdownItem`

下拉项。

| 字段        | 类型      | 默认值  | 说明                                     |
| ----------- | --------- | ------- | ---------------------------------------- |
| `key`       | `string`  | `—`     | 唯一键。                                 |
| `label`     | `string`  | `—`     | 可见文本。                               |
| `disabled?` | `boolean` | `false` | 是否禁用。                               |
| `danger?`   | `boolean` | `false` | 是否危险操作。                           |
| `group?`    | `string`  | `—`     | 分组标题；相同分组标题的菜单项连续渲染。 |
