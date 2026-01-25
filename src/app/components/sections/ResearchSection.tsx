import React from "react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

const labNotes = [
    {
        id: "001",
        title: "AI Lead Automation Systems",
        abstract:
            "Exploring how autonomous AI agents can identify, qualify, and nurture business leads through multi-channel outreach strategies.",
        tags: ["Automation", "Agents", "Sales"],
    },
    {
        id: "002",
        title: "Evaluating LLMs for Business Use",
        abstract:
            "A practical framework for benchmarking large language models across cost, latency, accuracy, and reliability for production workloads.",
        tags: ["LLMs", "Evaluation", "Enterprise"],
    },
    {
        id: "003",
        title: "Agent-Based Workflow Architecture",
        abstract:
            "Designing robust multi-agent systems that coordinate complex workflows with minimal human intervention.",
        tags: ["Agents", "Architecture", "Workflows"],
    },
];

export function ResearchSection() {
    return (
        <section id="research" className="py-24 md:py-32 px-6 bg-[var(--bg-primary)]">
            <div className="max-w-[1200px] mx-auto">
                {/* Section Header */}
                <div className="mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-4 block">
                        Research
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-4">
                        Research & Lab Notes
                    </h2>
                    <p className="text-lg text-[var(--text-secondary)] max-w-[600px]">
                        We publish applied AI experiments, system designs, and workflow breakdowns.
                    </p>
                </div>

                {/* Lab Notes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {labNotes.map((note) => (
                        <Card key={note.id} className="p-6 flex flex-col">
                            {/* Note Number */}
                            <div className="mb-4">
                                <span className="font-mono text-sm text-[var(--accent-primary)] border-2 border-[var(--accent-primary)] px-3 py-1">
                                    Lab Note #{note.id}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">
                                {note.title}
                            </h3>

                            {/* Abstract */}
                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-grow">
                                {note.abstract}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {note.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="font-mono text-xs text-[var(--text-muted)] border border-[var(--border-color)] px-2 py-1"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* CTA */}
                            <Button variant="secondary" className="w-full justify-center">
                                Read More →
                            </Button>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
