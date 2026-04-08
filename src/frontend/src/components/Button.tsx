import { cn } from "@/lib/utils";
import { type VariantProps, cva } from "class-variance-authority";
import { LoadingSpinner } from "./LoadingSpinner";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-accent active:scale-95 shadow-glow-red",
        secondary:
          "bg-secondary text-secondary-foreground border border-border hover:bg-muted active:scale-95",
        ghost:
          "text-muted-foreground hover:bg-muted hover:text-foreground active:scale-95",
        outline:
          "border border-border bg-transparent text-foreground hover:bg-muted active:scale-95",
        danger:
          "bg-destructive text-destructive-foreground hover:opacity-90 active:scale-95",
        hero: "bg-primary text-primary-foreground hover:bg-accent active:scale-[0.97] shadow-glow-red text-base font-bold tracking-wide rounded-xl",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-7 text-base",
        xl: "h-14 px-8 text-lg",
        icon: "h-10 w-10 p-0",
      },
      loading: {
        true: "animate-pulse-btn cursor-wait",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      loading: false,
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({
  className,
  variant,
  size,
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        buttonVariants({ variant, size, loading: isLoading, className }),
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <LoadingSpinner size="sm" />
          <span>{loadingText ?? children}</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
        </>
      )}
    </button>
  );
}

export { buttonVariants };
