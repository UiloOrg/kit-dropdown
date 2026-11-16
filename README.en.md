# UDropdown Dropdown

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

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
    <button type="button">More</button>
  </UDropdown>
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop         | Type             | Default       | Description                                                       |
| ------------ | ---------------- | ------------- | ----------------------------------------------------------------- |
| `appendTo?`  | `OverlayTarget`  | `—`           | Mount target; defaults to the global overlay container.           |
| `inline?`    | `boolean`        | `false`       | Render inline in the document flow for docs or embedded previews. |
| `items?`     | `DropdownItem[]` | `—`           | Menu items.                                                       |
| `open?`      | `boolean`        | `false`       | Whether open.                                                     |
| `placement?` | `'bottom-start'  | 'bottom-end'` | `'bottom-start'`                                                  | Alignment. |
| `label?`     | `string`         | `—`           | Accessible name.                                                  |

### Events

| Event         | Payload           | Description                       |
| ------------- | ----------------- | --------------------------------- |
| `update:open` | `[open: boolean]` | Emitted when open state changes.  |
| `select`      | `[key: string]`   | Emitted when an item is selected. |

### Slots

| Slot      | Description      |
| --------- | ---------------- |
| `default` | Trigger element. |
