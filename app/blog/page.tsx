"use client";

import { useEffect } from "react";
import { getAllMockPosts } from "@/lib/mockData";
import Card from "@/components/ui/Card";
import AnimatedText from "@/components/ui/AnimatedText";
import ScrollBackground from "@/components/ui/ScrollBackground";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function BlogPage() {
  // Scroll to top on mount - more robust approach
  useEffect(() => {
    // Immediate scroll
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    
    // Also disable scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Using mock data for frontend development
  // TODO: Replace with WordPress GraphQL when backend is ready
  const posts = getAllMockPosts();

  return (
    <div className="min-h-screen pt-24 pb-32 relative overflow-hidden">
      <ScrollBackground />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <AnimatedText variant="fade">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gradient">
              Blog
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Explore our latest insights, tutorials, and updates on AI and data
              visualization
            </p>
          </AnimatedText>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card delay={index * 0.1} hover>
                <div className="space-y-5">
                  <div className="w-full h-52 rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-primary/20 via-secondary/20 to-primary/20 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-5xl">📝</span>
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-200 line-clamp-2">
                    {post.title}
                  </h2>
                  <div className="flex items-center justify-between text-sm text-gray-500 pb-2 border-b border-white/10">
                    <span>{formatDate(post.date)}</span>
                    {post.author && (
                      <span className="text-primary font-medium">{post.author.name}</span>
                    )}
                  </div>
                  <p className="text-gray-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <Button variant="ghost" size="sm" className="mt-4">
                    Read More →
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}


