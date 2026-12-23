import { useEffect, useRef } from "react";

export default function CertificateDialog({ onClose, className, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      className={`m-0 w-full h-full max-w-none max-h-none overscroll-contain ${className}`}
      {...props}
    />
  );
}
