import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const sizeMap = {
  sm: "w-4 h-4 border-2",
  md: "w-6 h-6 border-2",
  lg: "w-10 h-10 border-3",
};

export function LoadingSpinner({
  size = "md",
  className,
  label,
}: LoadingSpinnerProps) {
  return (
    <div
      aria-live="polite"
      aria-label={label ?? "Loading"}
      className={cn("inline-flex items-center gap-2", className)}
    >
      <span
        className={cn(
          "rounded-full border-primary/30 border-t-primary animate-spin-fast flex-shrink-0",
          sizeMap[size],
        )}
        style={{ borderStyle: "solid" }}
      />
      {label && (
        <span className="text-muted-foreground text-sm font-medium">
          {label}
        </span>
      )}
    </div>
  );
}

interface GeneratingOverlayProps {
  message?: string;
}

export function GeneratingOverlay({
  message = "Generating your thumbnail…",
}: GeneratingOverlayProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-12 px-4">
      {/* Animated rings */}
      <div className="relative flex items-center justify-center">
        <span className="absolute w-20 h-20 rounded-full border-2 border-primary/20 animate-ping" />
        <span className="absolute w-14 h-14 rounded-full border-2 border-primary/30 animate-pulse" />
        <span
          className="w-10 h-10 rounded-full border-2 border-t-primary border-primary/20 animate-spin-fast block"
          style={{ borderStyle: "solid" }}
        />
      </div>

      <div className="text-center space-y-1">
        <p className="font-display font-semibold text-foreground text-lg">
          {message}
        </p>
        <p className="text-muted-foreground text-sm">
          This usually takes 5–15 seconds
        </p>
      </div>

      {/* Animated bar */}
      <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full"
          style={{
            animation: "progress-bar 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            width: "40%",
          }}
        />
      </div>

      <style>{`
        @keyframes progress-bar {
          0% { transform: translateX(-150%); }
          100% { transform: translateX(350%); }
        }
      `}</style>
    </div>
  );
}
