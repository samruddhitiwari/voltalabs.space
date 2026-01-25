import React from "react";
import Link from "next/link";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

// Sample blog posts - in production, these would come from the blog system
const featuredPosts = [
    {
        slug: "building-ai-products-that-matter",
        title: "Building AI Products That Matter",
        excerpt: "Our approach to creating AI tools that solve real problems for real people.",
        date: "Jan 2026",
        readTime: "5 min read",
    },
    {
        slug: "future-of-ai-automation",
        title: "The Future of AI Automation",
        excerpt: "How autonomous agents are reshaping business operations and workflows.",
        date: "Jan 2026",
        readTime: "8 min read",
    },
];

export function BlogSection() {
    return (
        <section id="blog" className="py-24 md:py-32 px-6 bg-[var(--bg-secondary)] border-y-2 border-[var(--border-color)]">
            <div className="max-w-[1200px] mx-auto">
                {/* Section Header */}
                <div className="mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-4 block">
                        Blog
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-4">
                        Latest Thoughts
                    </h2>
                    <p className="text-lg text-[var(--text-secondary)] max-w-[600px]">
                        Insights on AI, product development, and building in public.
                    </p>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {featuredPosts.map((post) => (
                        <Card key={post.slug} className="p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="font-mono text-xs text-[var(--text-muted)]">
                                    {post.date}
                                </span>
                                <span className="w-1 h-1 rounded-full bg-[var(--border-strong)]" />
                                <span className="font-mono text-xs text-[var(--text-muted)]">
                                    {post.readTime}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">
                                {post.title}
                            </h3>
                            <p className="text-sm text-[var(--text-secondary)] mb-6">
                                {post.excerpt}
                            </p>
                            <Link
                                href={`/blog/${post.slug}`}
                                className="font-mono text-sm text-[var(--accent-primary)] hover:underline"
                            >
                                Read Article →
                            </Link>
                        </Card>
                    ))}
                </div>

                {/* Medium Card */}
                <Card className="p-6 bg-[var(--bg-tertiary)]" hover={false}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                                We also publish selected articles on Medium.
                            </h3>
                            <p className="text-sm text-[var(--text-secondary)]">
                                Extended essays and deep dives on AI and technology.
                            </p>
                        </div>
                        <Button
                            variant="secondary"
                            href="https://medium.com"
                            className="flex-shrink-0"
                        >
                            Visit Medium →
                        </Button>
                    </div>
                </Card>

                {/* View All Link */}
                <div className="mt-8 text-center">
                    <Button variant="primary" href="/blog">
                        View All Posts
                    </Button>
                </div>
            </div>
        </section>
    );
}
