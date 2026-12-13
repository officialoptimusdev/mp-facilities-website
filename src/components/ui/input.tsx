import * as React from "react";
import { cn } from "@src/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl border border-[#D4E0F5] bg-white px-4 py-2 text-sm text-[#21252f] shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#484c50]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] focus-visible:border-[#0f57fb] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };

