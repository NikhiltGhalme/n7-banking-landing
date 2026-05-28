import { forwardRef, ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type Variant = "primary" | "outline" | "outline-dark";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  asChild?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={clsx(
        variant === "primary" && "btn-primary",
        variant === "outline" && "btn-outline",
        variant === "outline-dark" && "btn-outline-dark",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
});
