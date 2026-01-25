import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export function Input({ label, className = "", id, ...props }: InputProps) {
    return (
        <div className="flex flex-col gap-2">
            {label && (
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-[var(--text-secondary)] font-mono uppercase tracking-wider"
                >
                    {label}
                </label>
            )}
            <input
                id={id}
                className={`
          w-full px-4 py-3
          bg-[var(--bg-tertiary)] text-[var(--text-primary)]
          border-2 border-[var(--border-color)]
          placeholder:text-[var(--text-muted)]
          focus:outline-none focus:border-[var(--accent-primary)]
          transition-colors duration-150
          ${className}
        `}
                {...props}
            />
        </div>
    );
}

interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
}

export function Textarea({
    label,
    className = "",
    id,
    ...props
}: TextareaProps) {
    return (
        <div className="flex flex-col gap-2">
            {label && (
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-[var(--text-secondary)] font-mono uppercase tracking-wider"
                >
                    {label}
                </label>
            )}
            <textarea
                id={id}
                className={`
          w-full px-4 py-3
          bg-[var(--bg-tertiary)] text-[var(--text-primary)]
          border-2 border-[var(--border-color)]
          placeholder:text-[var(--text-muted)]
          focus:outline-none focus:border-[var(--accent-primary)]
          transition-colors duration-150
          resize-y min-h-[120px]
          ${className}
        `}
                {...props}
            />
        </div>
    );
}
