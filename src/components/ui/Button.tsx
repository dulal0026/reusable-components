import type { ComponentProps } from "react";
import {
  cva,
  type VariantProps,
} from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-lg font-medium",
    "cursor-pointer transition duration-200",
    "focus-visible:outline-2",
    "focus-visible:outline-offset-2",
    "focus-visible:outline-green-600",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "motion-safe:active:scale-95",
    "motion-reduce:transition-none",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-green-700 text-white hover:bg-green-800",

        secondary:
          "bg-gray-200 text-gray-900 hover:bg-gray-300",

        danger:
          "bg-red-600 text-white hover:bg-red-700",

        outline:
          "border border-green-700 text-green-700 hover:bg-green-50",

        ghost:
          "text-gray-700 hover:bg-gray-100",
      },

      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "size-10",
      },

      fullWidth: {
        true: "w-full",
        false: "",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  }
);

interface ButtonProps
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export default function Button({
  children,
  className,
  variant,
  size,
  fullWidth,
  isLoading = false,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={cn(
        buttonVariants({
          variant,
          size,
          fullWidth,
        }),
        className
      )}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="size-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
        />
      )}

      {children}
    </button>
  );
}