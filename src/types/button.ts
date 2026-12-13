import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface CustomButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "dark" | "outline" | "outline-light" | "secondary" | "ghost" | "link";
  size?: "xs" | "sm" | "default" | "md" | "lg" | "xl" | "icon";
  rounded?: "default" | "md" | "lg" | "xl" | "2xl" | "full";
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  withArrow?: boolean;
  arrowType?: "right" | "up-right";
  loading?: boolean;
  asChild?: boolean;
}

