import React from "react";
import { Button } from "../ui/Button";

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-6 overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 gradient-subtle" />

            {/* Grid pattern overlay */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `
            linear-gradient(var(--border-color) 1px, transparent 1px),
            linear-gradient(90deg, var(--border-color) 1px, transparent 1px)
          `,
                    backgroundSize: '60px 60px'
                }}
            />

            <div className="relative z-10 max-w-[900px] mx-auto text-center">
                {/* Lab Badge */}
                <div className="inline-block mb-8">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] border-2 border-[var(--border-color)] px-4 py-2 bg-[var(--bg-card)]">
                        Applied AI Lab
                    </span>
                </div>

                {/* Main Headline */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--text-primary)] leading-[1.1] tracking-tight mb-8">
                    Applied AI Systems.
                    <br />
                    <span className="text-[var(--text-secondary)]">Real Products.</span>
                    <br />
                    <span className="text-[var(--accent-primary)]">Real Impact.</span>
                </h1>

                {/* Subtext */}
                <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-[700px] mx-auto mb-12 leading-relaxed">
                    VoltaLabs is an independent AI lab building practical AI systems, SaaS products, and real-world experiments that help businesses and founders move faster.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="primary" size="lg" href="#products">
                        Explore Our Products
                    </Button>
                    <Button variant="secondary" size="lg" href="#research">
                        Read Lab Notes
                    </Button>
                </div>
            </div>

            {/* Bottom border accent */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--border-color)] to-transparent" />
        </section>
    );
}
