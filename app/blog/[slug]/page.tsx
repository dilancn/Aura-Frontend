import { getMockPostBySlug, getAllMockPosts } from "@/lib/mockData";
import { formatDate } from "@/lib/utils";
import AnimatedText from "@/components/ui/AnimatedText";
import Card from "@/components/ui/Card";
import Link from "next/link";
import { notFound } from "next/navigation";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  // Using mock data for frontend development
  // TODO: Replace with WordPress GraphQL when backend is ready
  const posts = getAllMockPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  // Using mock data for frontend development
  // TODO: Replace with WordPress GraphQL when backend is ready
  const post = getMockPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <AnimatedText variant="fade">
            <Link
              href="/blog"
              className="text-primary hover:text-secondary transition-colors mb-6 inline-block"
            >
              ← Back to Blog
            </Link>
          </AnimatedText>

          <AnimatedText variant="word" delay={0.2}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              {post.title}
            </h1>
          </AnimatedText>

          <AnimatedText variant="fade" delay={0.6}>
            <div className="flex items-center gap-4 text-gray-400 mb-8">
              <span>{formatDate(post.date)}</span>
              {post.author && (
                <>
                  <span>•</span>
                  <span className="text-primary">{post.author.name}</span>
                </>
              )}
            </div>
          </AnimatedText>
        </div>

        {/* Featured Image */}
        <div className="mb-12 rounded-xl overflow-hidden">
          <div className="w-full h-64 md:h-96 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <span className="text-6xl">📝</span>
          </div>
        </div>

        {/* Post Content */}
        <Card className="prose prose-invert prose-lg max-w-none">
          <div
            className="prose-headings:text-gray-100 prose-p:text-gray-300 prose-a:text-primary prose-strong:text-gray-100 prose-code:text-primary prose-pre:bg-black/50 prose-pre:border prose-pre:border-white/10"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </Card>
      </div>
    </div>
  );
}

