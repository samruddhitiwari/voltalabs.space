import React from "react";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
    const baseStyles = `
    bg-[var(--bg-card)] border-2 border-[var(--border-color)]
    transition-all duration-150
  `;

    const hoverStyles = hover
        ? `
    hover:border-[var(--border-strong)]
    hover:translate-x-[-2px] hover:translate-y-[-2px]
    hover:shadow-[6px_6px_0_rgba(0,0,0,0.8)]
  `
        : "";

    return (
        <div className={`${baseStyles} ${hoverStyles} ${className}`}>
            {children}
        </div>
    );
}

interface CardHeaderProps {
    children: React.ReactNode;
    className?: string;
}

export function CardHeader({ children, className = "" }: CardHeaderProps) {
    return <div className={`mb-4 ${className}`}>{children}</div>;
}

interface CardTitleProps {
    children: React.ReactNode;
    className?: string;
    as?: "h2" | "h3" | "h4";
}

export function CardTitle({
    children,
    className = "",
    as: Tag = "h3",
}: CardTitleProps) {
    return (
        <Tag
            className={`text-xl font-bold text-[var(--text-primary)] ${className}`}
        >
            {children}
        </Tag>
    );
}

interface CardDescriptionProps {
    children: React.ReactNode;
    className?: string;
}

export function CardDescription({
    children,
    className = "",
}: CardDescriptionProps) {
    return (
        <p className={`text-[var(--text-secondary)] text-sm leading-relaxed ${className}`}>
            {children}
        </p>
    );
}

interface CardContentProps {
    children: React.ReactNode;
    className?: string;
}

export function CardContent({ children, className = "" }: CardContentProps) {
    return <div className={className}>{children}</div>;
}

interface CardFooterProps {
    children: React.ReactNode;
    className?: string;
}

export function CardFooter({ children, className = "" }: CardFooterProps) {
    return <div className={`mt-6 ${className}`}>{children}</div>;
}
