"use client";

import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white group-[.toaster]:text-[#21252f] group-[.toaster]:border-[#BFD1FF] group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-[#484c50]",
          actionButton:
            "group-[.toast]:bg-[#0f57fb] group-[.toast]:text-white",
          cancelButton:
            "group-[.toast]:bg-[#f3f7ff] group-[.toast]:text-[#21252f]",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };

