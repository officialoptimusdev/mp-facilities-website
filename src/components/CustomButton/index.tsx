"use client";

import React, { forwardRef } from "react";
import { ArrowRight, ArrowUpRight, Loader2 } from "lucide-react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@src/lib/utils";
import type { CustomButtonProps } from "@src/types/button";

const CustomButton = forwardRef<HTMLButtonElement, CustomButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      rounded = "xl",
      leftIcon,
      rightIcon,
      withArrow = false,
      arrowType = "right",
      loading = false,
      disabled = false,
      asChild = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    const variantStyles = {
      primary:
        "bg-[#0f57fb] text-white font-semibold shadow-md shadow-[#0f57fb]/20 hover:bg-[#0b46d4] hover:shadow-lg hover:shadow-[#0f57fb]/30 active:scale-[0.98]",
      dark:
        "bg-[#21252f] text-white font-semibold shadow-md shadow-black/15 hover:bg-[#313c4d] hover:shadow-lg active:scale-[0.98]",
      outline:
        "border border-[#BFD1FF] bg-white text-[#21252f] font-semibold shadow-sm hover:bg-[#f3f7ff] hover:border-[#0f57fb] active:scale-[0.98]",
      "outline-light":
        "border border-white/30 bg-white/5 text-white font-semibold backdrop-blur-sm hover:bg-white/15 hover:border-white active:scale-[0.98]",
      secondary:
        "bg-[#f3f7ff] text-[#0f57fb] font-semibold hover:bg-[#e5eeff] active:scale-[0.98]",
      ghost:
        "bg-transparent text-[#21252f] font-semibold hover:bg-[#f3f7ff] hover:text-[#0f57fb] active:scale-[0.98]",
      link:
        "bg-transparent text-[#0f57fb] font-semibold underline-offset-4 hover:underline p-0 h-auto",
    };

    const sizeStyles = {
      xs: "h-8 px-3 text-xs gap-1.5",
      sm: "h-9 px-4 text-xs gap-2",
      default: "h-11 px-5 text-sm gap-2",
      md: "h-12 px-6 text-sm gap-2.5",
      lg: "h-13 px-7 py-3.5 text-base gap-2.5",
      xl: "h-14 px-8 text-base gap-3",
      icon: "size-10 p-0 flex items-center justify-center",
    };

    const roundedStyles = {
      default: "rounded-md",
      md: "rounded-lg",
      lg: "rounded-xl",
      xl: "rounded-2xl",
      "2xl": "rounded-3xl",
      full: "rounded-full",
    };

    return (
      <Comp
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "group inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none",
          variantStyles[variant],
          variant !== "link" && sizeStyles[size],
          roundedStyles[rounded],
          className
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className="size-4 animate-spin shrink-0" />
        ) : (
          leftIcon && (
            <span className="shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5">
              {leftIcon}
            </span>
          )
        )}

        <span className="truncate">{children}</span>

        {!loading && (
          <>
            {rightIcon && (
              <span className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                {rightIcon}
              </span>
            )}
            {withArrow &&
              (arrowType === "right" ? (
                <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              ) : (
                <ArrowUpRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              ))}
          </>
        )}
      </Comp>
    );
  }
);

CustomButton.displayName = "CustomButton";
export default CustomButton;

