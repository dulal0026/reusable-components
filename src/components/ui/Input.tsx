import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends ComponentProps<"input"> {
  label?: string;
  error?: string;
  helperText?: string;
}

export default function Input({
  label,
  error,
  helperText,
  className,
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const describedBy = [
    props["aria-describedby"],
    helperText && helperId,
    error && errorId,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={describedBy || undefined}
        className={cn(
          "h-11 w-full rounded-lg border bg-white px-3",
          "text-sm text-gray-900",
          "placeholder:text-gray-400",
          "transition-colors",
          "focus-visible:outline-2",
          "focus-visible:outline-offset-1",
          "disabled:cursor-not-allowed",
          "disabled:bg-gray-100 disabled:opacity-60",

          error
            ? "border-red-500 focus-visible:outline-red-500"
            : "border-gray-300 focus-visible:outline-green-600",

          className
        )}
      />

      {helperText && (
        <p id={helperId} className="text-xs text-gray-500">
          {helperText}
        </p>
      )}

      {error && (
        <p id={errorId} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}