import { type SelectHTMLAttributes, forwardRef } from "react";
import { HiChevronDown } from "react-icons/hi2";
import { cn } from "@/lib/utils";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, hasError, children, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          "h-11 w-full appearance-none rounded-xl border bg-white px-4 pr-10 text-sm text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-accent-400",
          hasError ? "border-red-400" : "border-border",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <HiChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
    </div>
  )
);
Select.displayName = "Select";
