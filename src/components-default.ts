import type {
  Props as UDropdownProps,
  Emits as UDropdownEmits,
  Slots as UDropdownSlots,
} from './UDropdown.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UDropdown?: UiloComponentDefault<UDropdownProps, UDropdownEmits, UDropdownSlots>;
  }
}
