import React from "react";

export function AboutSection() {
    return (
        <section id="about" className="py-24 md:py-32 px-6 bg-[var(--bg-primary)]">
            <div className="max-w-[1200px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Text Content */}
                    <div>
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-4 block">
                            About
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-8">
                            The Lab
                        </h2>

                        <div className="space-y-6 text-[var(--text-secondary)] leading-relaxed">
                            <p className="text-lg">
                                VoltaLabs is an independent applied AI lab focused on bridging the gap between research and real-world use cases.
                            </p>
                            <p>
                                We experiment, build, test, and ship — turning artificial intelligence into practical systems that actually work.
                            </p>
                            <p>
                                Our approach is simple: identify real problems, apply cutting-edge AI research, and build tools that deliver tangible value. No hype. No vaporware. Just working products.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="mt-12 grid grid-cols-3 gap-6">
                            <div className="border-l-2 border-[var(--accent-primary)] pl-4">
                                <span className="block text-3xl font-bold text-[var(--text-primary)]">3+</span>
                                <span className="text-sm text-[var(--text-muted)]">Products Live</span>
                            </div>
                            <div className="border-l-2 border-[var(--border-color)] pl-4">
                                <span className="block text-3xl font-bold text-[var(--text-primary)]">24/7</span>
                                <span className="text-sm text-[var(--text-muted)]">Systems Running</span>
                            </div>
                            <div className="border-l-2 border-[var(--border-color)] pl-4">
                                <span className="block text-3xl font-bold text-[var(--text-primary)]">100%</span>
                                <span className="text-sm text-[var(--text-muted)]">Bootstrapped</span>
                            </div>
                        </div>
                    </div>

                    {/* Visual Element */}
                    <div className="relative">
                        <div className="aspect-square border-2 border-[var(--border-color)] bg-[var(--bg-card)] p-8 flex items-center justify-center">
                            {/* Grid pattern */}
                            <div
                                className="absolute inset-4 opacity-10"
                                style={{
                                    backgroundImage: `
                    linear-gradient(var(--accent-primary) 1px, transparent 1px),
                    linear-gradient(90deg, var(--accent-primary) 1px, transparent 1px)
                  `,
                                    backgroundSize: '40px 40px'
                                }}
                            />

                            {/* Center element */}
                            <div className="relative z-10 text-center">
                                <div className="text-6xl md:text-8xl font-bold text-[var(--text-primary)] opacity-10">
                                    V
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="font-mono text-sm text-[var(--accent-primary)] tracking-[0.3em]">
                                        VOLTALABS
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Offset shadow box */}
                        <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[var(--border-color)] -z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
}
