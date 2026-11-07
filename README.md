# UDropdown 下拉菜单

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

触发器展开的操作菜单。

- 分类：浮层
- 起始版本：0.1.0
- 文档：[dropdown](../../../docs/components/dropdown.md)

## 安装

```bash
pnpm add @uilo/kit-dropdown
```

按需引入样式：

```ts
import '@uilo/kit-dropdown/style.css';
```

## 使用

```vue
<script setup lang="ts">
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
    <button type="button">更多</button>
  </UDropdown>
</template>
```

## API

### 属性

| 属性         | 类型             | 默认值        | 说明                                  |
| ------------ | ---------------- | ------------- | ------------------------------------- |
| `appendTo?`  | `OverlayTarget`  | `—`           | 挂载位置；默认使用全局 overlay 容器。 |
| `items?`     | `DropdownItem[]` | `—`           | 菜单项。                              |
| `open?`      | `boolean`        | `false`       | 是否展开。                            |
| `placement?` | `'bottom-start'  | 'bottom-end'` | `'bottom-start'`                      | 对齐方式。 |
| `label?`     | `string`         | `—`           | 可访问名称。                          |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 展开状态变化。 |
| `select`      | `[key: string]`   | 选中项。       |

### 插槽

| 插槽      | 说明       |
| --------- | ---------- |
| `default` | 触发元素。 |

## 示例

- `BasicDemo.vue`：基础用法
