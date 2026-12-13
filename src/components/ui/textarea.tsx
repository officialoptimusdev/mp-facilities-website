import * as React from "react";
import { cn } from "@src/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-xl border border-[#D4E0F5] bg-white px-4 py-3 text-sm text-[#21252f] shadow-sm transition-colors placeholder:text-[#484c50]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] focus-visible:border-[#0f57fb] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };

