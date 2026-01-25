import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "../ui/Card";
import { Button } from "../ui/Button";

const products = [
    {
        id: "gridpilot",
        name: "GridPilot",
        tagline: "ChatGPT for Excel & Google Sheets",
        description:
            "Use AI directly inside spreadsheets to analyze data, generate formulas, clean datasets, and automate repetitive spreadsheet work.",
        link: "https://gridpilot.voltalabs.space",
        status: "Live",
    },
    {
        id: "unriddle",
        name: "Unriddle",
        tagline: "Chat with Your PDFs",
        description:
            "Upload documents and instantly ask questions, summarize content, and extract insights using AI.",
        link: "https://unriddle.voltalabs.space",
        status: "Live",
    },
    {
        id: "verdict",
        name: "Verdict",
        tagline: "Your Startup, Judged",
        description:
            "Get instant AI-powered feedback on startup ideas, pitch decks, and business concepts.",
        link: "https://verdict.voltalabs.space",
        status: "Live",
    },
];

export function ProductsSection() {
    return (
        <section id="products" className="py-24 md:py-32 px-6 bg-[var(--bg-secondary)] border-y-2 border-[var(--border-color)]">
            <div className="max-w-[1200px] mx-auto">
                {/* Section Header */}
                <div className="mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-4 block">
                        Products
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-4">
                        What We&apos;ve Built
                    </h2>
                    <p className="text-lg text-[var(--text-secondary)] max-w-[600px]">
                        Real AI products solving real problems. Each tool is built with precision and purpose.
                    </p>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <Card key={product.id} className="p-6 flex flex-col h-full">
                            <CardHeader className="mb-2">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                                        {product.status}
                                    </span>
                                </div>
                                <CardTitle className="text-2xl mb-1">{product.name}</CardTitle>
                                <p className="text-sm font-medium text-[var(--text-secondary)]">
                                    {product.tagline}
                                </p>
                            </CardHeader>

                            <CardDescription className="flex-grow">
                                {product.description}
                            </CardDescription>

                            <CardFooter>
                                <Button
                                    variant="secondary"
                                    href={product.link}
                                    className="w-full justify-center"
                                >
                                    Visit Product →
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
