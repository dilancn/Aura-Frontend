"use client";

import { getAllMockPosts } from "@/lib/mockData";
import HeroScene from "@/components/3d/HeroScene";
import AnimatedText from "@/components/ui/AnimatedText";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatCard from "@/components/ui/StatCard";
import ScrollBackground from "@/components/ui/ScrollBackground";
import Newsletter from "@/components/common/Newsletter";
import { motion } from "framer-motion";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

const features = [
  {
    title: "Generative AI",
    description:
      "Harness the power of cutting-edge AI to create stunning visualizations and intelligent solutions.",
    icon: "🤖",
  },
  {
    title: "Data Visualization",
    description:
      "Transform complex data into beautiful, interactive visual stories that drive insights.",
    icon: "📊",
  },
  {
    title: "Real-Time Analytics",
    description:
      "Monitor and analyze data in real-time with our advanced analytics platform.",
    icon: "⚡",
  },
  {
    title: "Custom Solutions",
    description:
      "Tailored solutions designed to meet your unique business needs and challenges.",
    icon: "🎯",
  },
];

export default function HomePage() {
  // Using mock data for frontend development
  // TODO: Replace with WordPress GraphQL when backend is ready
  const latestPosts = getAllMockPosts(3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Hero Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-20">
            {/* Left: Text Content */}
            <div className="space-y-8 z-10">
              <AnimatedText variant="word" delay={0.2}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-center lg:text-left">
                  <span className="text-gradient">Aura:</span> Visualize the
                  Future
                </h1>
              </AnimatedText>

              <AnimatedText variant="fade" delay={0.8}>
                <p className="text-xl md:text-2xl text-gray-400 leading-relaxed text-justify lg:text-left">
                  A cutting-edge startup specializing in generative AI and data
                  visualization. Transform your data into stunning visual
                  experiences.
                </p>
              </AnimatedText>

              <AnimatedText variant="fade" delay={1.2}>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  <Link href="/contact">
                    <Button size="lg">Get Started</Button>
                  </Link>
                  <Link href="/blog">
                    <Button variant="gradient" size="lg">Learn More</Button>
                  </Link>
                </div>
              </AnimatedText>
            </div>

            {/* Right: 3D Scene */}
            <div className="relative h-[500px] lg:h-[600px] w-full">
              <div className="absolute inset-0">
                <HeroScene />
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            <StatCard
              value="500+"
              label="Projects Completed"
              icon="🚀"
              delay={0.1}
            />
            <StatCard
              value="50+"
              label="Happy Clients"
              icon="😊"
              delay={0.2}
            />
            <StatCard
              value="99%"
              label="Satisfaction Rate"
              icon="⭐"
              delay={0.3}
            />
            <StatCard
              value="24/7"
              label="Support Available"
              icon="💬"
              delay={0.4}
            />
          </div>

          {/* Quick Features Preview */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <AnimatedText variant="fade">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
                  Why Choose Aura?
                </h2>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                  Experience the power of next-generation AI and data visualization
                </p>
              </AnimatedText>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card delay={0.1} hover>
                <div className="text-center">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-200">
                    Lightning Fast
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Process and visualize data in real-time with our optimized
                    infrastructure.
                  </p>
                </div>
              </Card>

              <Card delay={0.2} hover>
                <div className="text-center">
                  <div className="text-4xl mb-4">🎨</div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-200">
                    Beautiful Design
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Create stunning visualizations that captivate and engage your
                    audience.
                  </p>
                </div>
              </Card>

              <Card delay={0.3} hover>
                <div className="text-center">
                  <div className="text-4xl mb-4">🔒</div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-200">
                    Secure & Reliable
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Enterprise-grade security with 99.9% uptime guarantee for your
                    peace of mind.
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <AnimatedText variant="fade">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
                  Trusted By Industry Leaders
                </h2>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                  Join thousands of companies transforming their data visualization
                </p>
              </AnimatedText>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: "TechCorp", logo: "🏢" },
                { name: "DataFlow", logo: "📊" },
                { name: "InnovateAI", logo: "🤖" },
                { name: "CloudViz", logo: "☁️" },
              ].map((company, index) => (
                <motion.div
                  key={company.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="glassmorphism rounded-2xl p-8 backdrop-blur-xl bg-white/5 border-white/10 hover:border-primary/50 transition-all duration-300 text-center"
                >
                  <div className="text-5xl mb-4">{company.logo}</div>
                  <div className="text-lg font-semibold text-gray-200">
                    {company.name}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="relative mb-16 md:mb-24">
            <Card className="text-center p-12 md:p-16 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10 border-primary/30">
              <AnimatedText variant="fade">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">
                  Ready to Transform Your Data?
                </h2>
                <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                  Join thousands of companies using Aura to visualize their data
                  and make better decisions.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contact">
                    <Button size="lg">Start Free Trial</Button>
                  </Link>
                  <Link href="/blog">
                    <Button variant="gradient" size="lg">
                      View Case Studies
                    </Button>
                  </Link>
                </div>
              </AnimatedText>
            </Card>
          </div>
        </div>

        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-32 relative overflow-hidden">
        <ScrollBackground />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <AnimatedText variant="fade">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
                What We Offer
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Discover the powerful tools and services that drive innovation
              </p>
            </AnimatedText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} delay={index * 0.1} hover>
                <div className="text-center">
                  <div className="text-5xl mb-6">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-200">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-8 md:py-12 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Newsletter />
        </div>
      </section>

      {/* Latest Blog Section */}
      <section className="py-16 md:py-32 relative overflow-hidden">
        <ScrollBackground />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 md:mb-16 overflow-visible">
            <AnimatedText variant="fade">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient overflow-visible pb-2">
                Latest Insights
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Stay updated with our latest thoughts and discoveries
              </p>
            </AnimatedText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {latestPosts.map((post, index) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="h-full">
                <Card delay={index * 0.1} hover className="h-full">
                  <div className="space-y-4 flex flex-col h-full">
                    <h3 className="text-xl font-semibold text-gray-200 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {formatDate(post.date)}
                    </p>
                    <p className="text-gray-400 text-sm line-clamp-3 flex-grow">
                      {post.excerpt.replace(/<[^>]*>/g, "")}
                    </p>
                    <Button variant="ghost" size="sm" className="mt-auto self-start">
                      Read More →
                    </Button>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/blog">
              <Button variant="gradient" size="lg">View All Posts</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

