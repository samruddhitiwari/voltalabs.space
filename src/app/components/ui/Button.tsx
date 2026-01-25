import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary";
    size?: "default" | "lg";
    children: React.ReactNode;
    href?: string;
}

export function Button({
    variant = "primary",
    size = "default",
    children,
    className = "",
    href,
    ...props
}: ButtonProps) {
    const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-semibold transition-all duration-150
    border-2 cursor-pointer
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

    const sizeStyles = {
        default: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
    };

    const variantStyles = {
        primary: `
      bg-[var(--text-primary)] text-[var(--bg-primary)]
      border-[var(--text-primary)]
      hover:translate-x-[-2px] hover:translate-y-[-2px]
      hover:shadow-[4px_4px_0_var(--accent-primary)]
      active:translate-x-0 active:translate-y-0 active:shadow-none
    `,
        secondary: `
      bg-transparent text-[var(--text-primary)]
      border-[var(--border-strong)]
      hover:border-[var(--text-primary)]
      hover:translate-x-[-2px] hover:translate-y-[-2px]
      hover:shadow-[4px_4px_0_var(--border-strong)]
      active:translate-x-0 active:translate-y-0 active:shadow-none
    `,
    };

    const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

    if (href) {
        return (
            <a href={href} className={combinedClassName}>
                {children}
            </a>
        );
    }

    return (
        <button className={combinedClassName} {...props}>
            {children}
        </button>
    );
}
