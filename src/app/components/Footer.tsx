import React from "react";
import Link from "next/link";

const footerLinks = [
    { href: "/blog", label: "Blog" },
    { href: "#research", label: "Research" },
    { href: "#products", label: "Products" },
    { href: "https://medium.com", label: "Medium", external: true },
    { href: "#contact", label: "Contact" },
];

export function Footer() {
    return (
        <footer className="border-t-2 border-[var(--border-color)] bg-[var(--bg-primary)]">
            <div className="max-w-[1200px] mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    {/* Logo and Copyright */}
                    <div className="flex flex-col gap-2">
                        <span className="text-xl font-bold text-[var(--text-primary)]">
                            VoltaLabs
                        </span>
                        <span className="text-sm text-[var(--text-muted)]">
                            VoltaLabs © 2026
                        </span>
                    </div>

                    {/* Links */}
                    <nav>
                        <ul className="flex flex-wrap gap-6 md:gap-8">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    {link.external ? (
                                        <a
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                                        >
                                            {link.label}
                                        </a>
                                    ) : (
                                        <Link
                                            href={link.href}
                                            className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                                        >
                                            {link.label}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
