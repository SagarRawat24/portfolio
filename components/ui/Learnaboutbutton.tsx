// components/ui/corner-frame.tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* Root: size sets padding, text size, and the corner geometry variables */
const cornerFrameVariants = cva(
  "relative inline-flex items-center justify-center font-medium",
  {
    variants: {
      size: {
        sm: "px-3 py-1.5 text-sm [--cf-size:10px] [--cf-thickness:2px] [--cf-offset:3px]",
        md: "px-6 py-3 text-2xl [--cf-size:16px] [--cf-thickness:2px] [--cf-offset:4px]",
        lg: "px-8 py-4 text-4xl [--cf-size:24px] [--cf-thickness:3px] [--cf-offset:6px]",
      },
      variant: {
        default: "bg-neutral-900/80 text-white [--cf-color:#a3a3a3]",
        accent: "bg-neutral-900/80 text-white [--cf-color:#22c55e]",
        light: "bg-white text-black [--cf-color:#171717]",
      },
    },
    defaultVariants: { size: "md", variant: "default" },
  }
);

/* Corner: one L-shaped bracket, positioned by variant */
const cornerVariants = cva(
  "pointer-events-none absolute size-[var(--cf-size)] border-[color:var(--cf-color)]",
  {
    variants: {
      position: {
        tl: "top-[calc(var(--cf-offset)*-1)] left-[calc(var(--cf-offset)*-1)] border-t-[length:var(--cf-thickness)] border-l-[length:var(--cf-thickness)]",
        tr: "top-[calc(var(--cf-offset)*-1)] right-[calc(var(--cf-offset)*-1)] border-t-[length:var(--cf-thickness)] border-r-[length:var(--cf-thickness)]",
        bl: "bottom-[calc(var(--cf-offset)*-1)] left-[calc(var(--cf-offset)*-1)] border-b-[length:var(--cf-thickness)] border-l-[length:var(--cf-thickness)]",
        br: "bottom-[calc(var(--cf-offset)*-1)] right-[calc(var(--cf-offset)*-1)] border-b-[length:var(--cf-thickness)] border-r-[length:var(--cf-thickness)]",
      },
    },
  }
);

type CornerProps = React.HTMLAttributes<HTMLSpanElement> &
  Required<VariantProps<typeof cornerVariants>>;

function CornerFrameCorner({ position, className, ...props }: CornerProps) {
  return (
    <span
      data-slot="corner-frame-corner"
      className={cn(cornerVariants({ position }), className)}
      {...props}
    />
  );
}

export interface CornerFrameProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cornerFrameVariants> {
  /** Classes applied to all four corners */
  cornerClassName?: string;
}

const CornerFrame = React.forwardRef<HTMLDivElement, CornerFrameProps>(
  ({ className, size, variant, cornerClassName, children, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="corner-frame"
      className={cn(cornerFrameVariants({ size, variant }), className)}
      {...props}
    >
      {(["tl", "tr", "bl", "br"] as const).map((p) => (
        <CornerFrameCorner key={p} position={p} className={cornerClassName} />
      ))}
      {children}
    </div>
  )
);
CornerFrame.displayName = "CornerFrame";

export { CornerFrame, CornerFrameCorner, cornerFrameVariants };