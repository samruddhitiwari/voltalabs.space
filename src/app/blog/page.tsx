import { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Card } from "../components/ui/Card";

export const metadata: Metadata = {
    title: "Blog — VoltaLabs",
    description: "Insights on AI, product development, and building in public from VoltaLabs.",
};

export default function BlogPage() {
    const posts = getAllPosts();

    return (
        <>
            <Navbar />
            <main className="pt-24 pb-16 min-h-screen">
                <div className="max-w-[900px] mx-auto px-6">
                    {/* Header */}
                    <div className="mb-16">
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-4 block">
                            Blog
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
                            All Posts
                        </h1>
                        <p className="text-lg text-[var(--text-secondary)]">
                            Insights on AI, product development, and building in public.
                        </p>
                    </div>

                    {/* Posts List */}
                    {posts.length === 0 ? (
                        <div className="border-2 border-[var(--border-color)] p-12 text-center">
                            <p className="text-[var(--text-secondary)] mb-4">
                                No posts yet. Check back soon.
                            </p>
                            <Link
                                href="/"
                                className="font-mono text-sm text-[var(--accent-primary)] hover:underline"
                            >
                                ← Back to Home
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {posts.map((post) => (
                                <Link key={post.slug} href={`/blog/${post.slug}`}>
                                    <Card className="p-6 block">
                                        <div className="flex items-center gap-4 mb-3">
                                            <span className="font-mono text-xs text-[var(--text-muted)]">
                                                {post.date}
                                            </span>
                                            <span className="w-1 h-1 rounded-full bg-[var(--border-strong)]" />
                                            <span className="font-mono text-xs text-[var(--text-muted)]">
                                                {post.readTime}
                                            </span>
                                        </div>
                                        <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                                            {post.title}
                                        </h2>
                                        <p className="text-[var(--text-secondary)] text-sm">
                                            {post.excerpt}
                                        </p>
                                        {post.tags && post.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {post.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="font-mono text-xs text-[var(--text-muted)] border border-[var(--border-color)] px-2 py-1"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Back Link */}
                    <div className="mt-12">
                        <Link
                            href="/"
                            className="font-mono text-sm text-[var(--accent-primary)] hover:underline"
                        >
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
