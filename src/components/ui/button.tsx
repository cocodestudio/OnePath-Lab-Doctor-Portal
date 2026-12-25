import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[6px] text-xs font-semibold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#185e48] text-white shadow-2xs hover:bg-[#134e3b] active:scale-[0.99]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-2xs",
        outline:
          "border border-[#e5e8e6] bg-white hover:bg-[#f4f6f5] hover:text-[#101f1a] text-[#101f1a] shadow-2xs",
        secondary:
          "bg-[#f4f6f5] text-[#101f1a] hover:bg-[#e5e8e6]",
        ghost:
          "hover:bg-[#f4f6f5] hover:text-[#101f1a] text-[#52635d]",
        link:
          "text-[#185e48] underline-offset-4 hover:underline",
        emerald:
          "bg-[#185e48] hover:bg-[#134e3b] text-white shadow-2xs active:scale-[0.99]",
        softEmerald:
          "bg-emerald-50 text-[#185e48] hover:bg-emerald-100 border border-emerald-200/80",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-[6px] px-3 text-[11px]",
        lg: "h-11 rounded-[8px] px-6 text-sm",
        icon: "h-9 w-9 p-0",
        iconSm: "h-8 w-8 p-0 rounded-[6px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

