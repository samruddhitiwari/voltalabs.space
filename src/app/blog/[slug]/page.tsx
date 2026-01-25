import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPostSlugs } from "@/lib/blog";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = getAllPostSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        return {
            title: "Post Not Found — VoltaLabs",
        };
    }

    return {
        title: `${post.title} — VoltaLabs`,
        description: post.excerpt,
    };
}

export default async function BlogPostPage({ params }: PageProps) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    return (
        <>
            <Navbar />
            <main className="pt-24 pb-16 min-h-screen">
                <article className="max-w-[700px] mx-auto px-6">
                    {/* Header */}
                    <header className="mb-12">
                        <Link
                            href="/blog"
                            className="font-mono text-sm text-[var(--accent-primary)] hover:underline mb-8 inline-block"
                        >
                            ← Back to Blog
                        </Link>

                        <div className="flex items-center gap-4 mb-4">
                            <span className="font-mono text-xs text-[var(--text-muted)]">
                                {post.date}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-[var(--border-strong)]" />
                            <span className="font-mono text-xs text-[var(--text-muted)]">
                                {post.readTime}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] leading-tight mb-6">
                            {post.title}
                        </h1>

                        {post.tags && post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="font-mono text-xs text-[var(--accent-primary)] border border-[var(--accent-primary)] px-2 py-1"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </header>

                    {/* Content */}
                    <div
                        className="prose prose-invert prose-lg max-w-none
              prose-headings:font-bold prose-headings:text-[var(--text-primary)]
              prose-p:text-[var(--text-secondary)] prose-p:leading-relaxed
              prose-a:text-[var(--accent-primary)] prose-a:no-underline hover:prose-a:underline
              prose-strong:text-[var(--text-primary)]
              prose-code:text-[var(--accent-primary)] prose-code:bg-[var(--bg-tertiary)] prose-code:px-1 prose-code:py-0.5 prose-code:rounded-none prose-code:font-mono prose-code:text-sm
              prose-pre:bg-[var(--bg-tertiary)] prose-pre:border-2 prose-pre:border-[var(--border-color)] prose-pre:rounded-none
              prose-blockquote:border-l-2 prose-blockquote:border-[var(--accent-primary)] prose-blockquote:text-[var(--text-secondary)]
              prose-ul:text-[var(--text-secondary)] prose-ol:text-[var(--text-secondary)]
              prose-li:marker:text-[var(--accent-primary)]"
                        dangerouslySetInnerHTML={{ __html: post.content || "" }}
                    />

                    {/* Footer */}
                    <footer className="mt-16 pt-8 border-t-2 border-[var(--border-color)]">
                        <Link
                            href="/blog"
                            className="font-mono text-sm text-[var(--accent-primary)] hover:underline"
                        >
                            ← Back to Blog
                        </Link>
                    </footer>
                </article>
            </main>
            <Footer />
        </>
    );
}
