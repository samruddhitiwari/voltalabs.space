"use client";

import React, { useState } from "react";
import { Input, Textarea } from "../ui/Input";
import { Button } from "../ui/Button";

export function ContactSection() {
    const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormState("submitting");

        // Simulate form submission (frontend-only)
        setTimeout(() => {
            setFormState("success");
        }, 1000);
    };

    return (
        <section id="contact" className="py-24 md:py-32 px-6 bg-[var(--bg-secondary)] border-t-2 border-[var(--border-color)]">
            <div className="max-w-[1200px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left Content */}
                    <div>
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-4 block">
                            Contact
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
                            Get in Touch
                        </h2>
                        <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
                            Interested in collaborating or exploring AI automation for your business?
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <span className="font-mono text-sm text-[var(--text-muted)]">[Email]</span>
                                <a
                                    href="mailto:hello@voltalabs.space"
                                    className="text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                                >
                                    hello@voltalabs.space
                                </a>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="font-mono text-sm text-[var(--text-muted)]">[Web]</span>
                                <span className="text-[var(--text-primary)]">voltalabs.space</span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="border-2 border-[var(--border-color)] bg-[var(--bg-card)] p-6 md:p-8">
                        {formState === "success" ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <div className="w-16 h-16 border-2 border-[var(--accent-primary)] flex items-center justify-center mb-6">
                                    <span className="text-2xl text-[var(--accent-primary)]">✓</span>
                                </div>
                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                                    Message Sent
                                </h3>
                                <p className="text-[var(--text-secondary)]">
                                    We&apos;ll get back to you soon.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <Input
                                    id="name"
                                    name="name"
                                    label="Name"
                                    placeholder="Your name"
                                    required
                                />
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    label="Email"
                                    placeholder="you@example.com"
                                    required
                                />
                                <Textarea
                                    id="message"
                                    name="message"
                                    label="Message"
                                    placeholder="Tell us about your project or idea..."
                                    rows={5}
                                    required
                                />
                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="w-full justify-center"
                                    disabled={formState === "submitting"}
                                >
                                    {formState === "submitting" ? "Sending..." : "Send Message"}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
