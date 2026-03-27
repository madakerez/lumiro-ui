import { BrnSonnerToaster, BrnSonnerImports, toast, toastState } from '@spartan-ng/brain/sonner';

// Toast notifications via Spartan Sonner.
//
// Setup: Add <brn-sonner-toaster /> in your root app template.
// Usage: Import { toast } from '@lumiro/ui' and call toast('Message') or toast.success('Done!')

export const LuiToastImports = [...BrnSonnerImports] as const;
export { BrnSonnerToaster, toast, toastState };
