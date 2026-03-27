import { Toaster as SonnerToaster, toast } from 'sonner';
import type { ComponentProps } from 'react';
import './toast.scss';

type ToasterProps = ComponentProps<typeof SonnerToaster>;

function Toaster(props: ToasterProps) {
  return (
    <SonnerToaster
      position="bottom-right"
      toastOptions={{
        className: 'lui-toast',
      }}
      {...props}
    />
  );
}

export { Toaster, toast };
