# UDropdown Dropdown

English | [简体中文](https://github.com/UiloOrg/kit-dropdown/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Action menu expanded from a trigger.

- Category：Overlay
- Since：0.1.0
- Repository：[UiloOrg/kit-dropdown](https://github.com/UiloOrg/kit-dropdown)

## Install

```bash
pnpm add @uilo/kit-dropdown
```

## Usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UDropdown } from '@uilo/kit-dropdown';

const open = ref(false);
const items = [
  { key: 'edit', label: 'Edit' },
  { key: 'delete', label: 'Delete', danger: true },
];
</script>

<template>
  <UDropdown v-model:open="open" :items="items" label="More actions">
    <UButton size="sm">More</UButton>
  </UDropdown>
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `ContentDemo.en-US.vue`: Custom panel
- `GroupDemo.en-US.vue`: Grouped menu

## API

### Props

| Prop                   | Type                                                         | Default          | Description                                                       |
| ---------------------- | ------------------------------------------------------------ | ---------------- | ----------------------------------------------------------------- |
| `appendTo?`            | `OverlayTarget`                                              | `—`              | Mount target; defaults to the global overlay container.           |
| `inline?`              | `boolean`                                                    | `false`          | Render inline in the document flow for docs or embedded previews. |
| `items?`               | `DropdownItem[]`                                             | `—`              | Menu items.                                                       |
| `open?`                | `boolean`                                                    | `false`          | Whether open.                                                     |
| `placement?`           | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end'` | `'bottom-start'` | Alignment.                                                        |
| `label?`               | `string`                                                     | `—`              | Accessible name.                                                  |
| `manual?`              | `boolean`                                                    | `false`          | —                                                                 |
| `matchWidth?`          | `boolean`                                                    | `false`          | —                                                                 |
| `block?`               | `boolean`                                                    | `false`          | —                                                                 |
| `panelClass?`          | `string`                                                     | `—`              | —                                                                 |
| `panelId?`             | `string`                                                     | `—`              | —                                                                 |
| `contentRole?`         | `'menu' \| 'listbox'`                                        | `'menu'`         | —                                                                 |
| `ariaMultiselectable?` | `boolean`                                                    | `—`              | —                                                                 |

### Events

| Event         | Payload           | Description                       |
| ------------- | ----------------- | --------------------------------- |
| `update:open` | `[open: boolean]` | Emitted when open state changes.  |
| `select`      | `[key: string]`   | Emitted when an item is selected. |

### Exposed API

| Method    | Type                  | Description |
| --------- | --------------------- | ----------- |
| `trigger` | `HTMLElement \| null` | —           |
| `panel`   | `HTMLElement \| null` | —           |
| `isOpen`  | `boolean`             | —           |
| `close`   | `() => void`          | —           |
| `toggle`  | `() => void`          | —           |

### Slots

| Slot      | Payload                                 | Description                                                              |
| --------- | --------------------------------------- | ------------------------------------------------------------------------ |
| `default` | —                                       | Trigger element.                                                         |
| `content` | —                                       | Custom panel content; when provided, `items` are not rendered.           |
| `item`    | `item: DropdownItem`<br>`index: number` | Custom menu item content; the scope provides the current item and index. |

### Type definitions

#### `DropdownItem`

Dropdown item.

| Field       | Type      | Default | Description                                                         |
| ----------- | --------- | ------- | ------------------------------------------------------------------- |
| `key`       | `string`  | `—`     | Unique key.                                                         |
| `label`     | `string`  | `—`     | Visible label.                                                      |
| `disabled?` | `boolean` | `false` | Whether disabled.                                                   |
| `danger?`   | `boolean` | `false` | Whether danger.                                                     |
| `group?`    | `string`  | `—`     | Group label; consecutive items with the same label render together. |
