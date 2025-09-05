import React from "react";

type ButtonProps = {
  variant?: "primary" | "secondary";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className = "", children, ...props }, ref) => {
    const baseStyles =
      "px-4 py-2 rounded font-semibold transition-colors duration-300 focus:outline-none";

    const variantStyles =
      variant === "primary"
    ? "bg-neonCyan text-cyberBg hover:bg-neonPink"
        : "bg-cyberBg text-neonMagenta border border-neonMagenta hover:bg-neonMagenta hover:text-cyberBg";

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
