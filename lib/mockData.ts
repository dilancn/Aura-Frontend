/**
 * Mock data for frontend development
 * This will be replaced with WordPress GraphQL queries later
 */

import { Post } from "./types";

export const mockPosts: Post[] = [
  {
    slug: "introduction-to-generative-ai",
    title: "Introduction to Generative AI: The Future of Creativity",
    date: "2024-01-15T10:00:00Z",
    excerpt: "Explore how generative AI is revolutionizing creative industries and transforming the way we think about artificial intelligence.",
    content: `
      <h2>What is Generative AI?</h2>
      <p>Generative AI represents a paradigm shift in artificial intelligence, enabling machines to create content that was once thought to be exclusively human. From text and images to music and code, generative AI models are pushing the boundaries of what's possible.</p>
      
      <h2>The Technology Behind It</h2>
      <p>At the core of generative AI are advanced machine learning models like GPT, DALL-E, and Stable Diffusion. These models are trained on vast datasets and can generate new content based on patterns they've learned.</p>
      
      <h2>Applications in Business</h2>
      <p>Businesses are leveraging generative AI for content creation, customer service, product design, and more. The potential applications are virtually limitless.</p>
      
      <h2>Looking Forward</h2>
      <p>As the technology continues to evolve, we can expect even more sophisticated and creative outputs from generative AI systems. The future is bright, and it's being written by AI.</p>
    `,
    author: {
      name: "Sarah Chen",
    },
  },
  {
    slug: "data-visualization-best-practices",
    title: "Data Visualization Best Practices: Making Data Speak",
    date: "2024-01-10T14:30:00Z",
    excerpt: "Learn the essential principles of effective data visualization and how to create compelling visual stories from your data.",
    content: `
      <h2>Why Data Visualization Matters</h2>
      <p>In our data-driven world, the ability to effectively communicate insights through visualization is crucial. Good data visualization can make complex information accessible and actionable.</p>
      
      <h2>Key Principles</h2>
      <ul>
        <li><strong>Clarity:</strong> Your visualization should immediately convey the main message</li>
        <li><strong>Simplicity:</strong> Avoid unnecessary complexity that distracts from the data</li>
        <li><strong>Accuracy:</strong> Ensure your visualizations accurately represent the underlying data</li>
        <li><strong>Context:</strong> Provide enough context for viewers to understand the significance</li>
      </ul>
      
      <h2>Choosing the Right Chart Type</h2>
      <p>Different data types and relationships call for different visualization approaches. Bar charts for comparisons, line charts for trends, scatter plots for correlations, and so on.</p>
      
      <h2>Color and Design</h2>
      <p>Color choice can make or break a visualization. Use color intentionally to highlight important information and maintain consistency throughout your design.</p>
    `,
    author: {
      name: "Michael Rodriguez",
    },
  },
  {
    slug: "real-time-analytics-platform",
    title: "Building a Real-Time Analytics Platform: A Technical Deep Dive",
    date: "2024-01-05T09:15:00Z",
    excerpt: "Discover the architecture and technologies behind modern real-time analytics platforms and how they process massive data streams.",
    content: `
      <h2>Architecture Overview</h2>
      <p>Real-time analytics platforms require a robust architecture capable of processing high-velocity data streams while maintaining low latency. This typically involves a combination of stream processing, in-memory databases, and efficient data pipelines.</p>
      
      <h2>Key Technologies</h2>
      <p>Modern platforms leverage technologies like Apache Kafka for event streaming, Apache Flink or Spark for stream processing, and Redis or Apache Ignite for in-memory data storage.</p>
      
      <h2>Challenges and Solutions</h2>
      <p>Building real-time analytics comes with unique challenges: handling data volume, ensuring consistency, managing state, and maintaining performance. We explore proven solutions for each of these challenges.</p>
      
      <h2>Best Practices</h2>
      <p>From data modeling to query optimization, we share best practices learned from building production-grade real-time analytics systems.</p>
    `,
    author: {
      name: "David Kim",
    },
  },
  {
    slug: "ai-ethics-in-business",
    title: "AI Ethics in Business: Navigating the New Frontier",
    date: "2023-12-28T16:45:00Z",
    excerpt: "As AI becomes more prevalent in business, understanding and implementing ethical AI practices is more important than ever.",
    content: `
      <h2>The Importance of Ethical AI</h2>
      <p>As artificial intelligence systems become more powerful and widespread, ensuring they're used ethically is crucial for building trust and avoiding harm.</p>
      
      <h2>Key Ethical Considerations</h2>
      <ul>
        <li><strong>Fairness:</strong> Ensuring AI systems don't perpetuate or amplify biases</li>
        <li><strong>Transparency:</strong> Making AI decision-making processes understandable</li>
        <li><strong>Privacy:</strong> Protecting user data and respecting privacy rights</li>
        <li><strong>Accountability:</strong> Establishing clear responsibility for AI outcomes</li>
      </ul>
      
      <h2>Implementing Ethical AI</h2>
      <p>Organizations need to establish clear guidelines, conduct regular audits, and involve diverse stakeholders in AI development and deployment decisions.</p>
      
      <h2>Looking Ahead</h2>
      <p>The field of AI ethics is evolving rapidly. Staying informed and proactive is essential for any organization deploying AI systems.</p>
    `,
    author: {
      name: "Emily Watson",
    },
  },
  {
    slug: "future-of-data-science",
    title: "The Future of Data Science: Trends and Predictions",
    date: "2023-12-20T11:20:00Z",
    excerpt: "Explore emerging trends in data science and what the future holds for data professionals and organizations.",
    content: `
      <h2>Emerging Trends</h2>
      <p>The field of data science continues to evolve rapidly, with new tools, techniques, and applications emerging regularly. Understanding these trends is key to staying ahead.</p>
      
      <h2>Automated Machine Learning</h2>
      <p>AutoML is making machine learning more accessible, allowing non-experts to build and deploy models with minimal coding knowledge.</p>
      
      <h2>Edge Computing and IoT</h2>
      <p>As more devices connect to the internet, processing data at the edge becomes increasingly important for real-time decision-making.</p>
      
      <h2>Explainable AI</h2>
      <p>As AI models become more complex, the need for explainability grows. Understanding how models make decisions is crucial for trust and compliance.</p>
      
      <h2>Data Science as a Service</h2>
      <p>Cloud-based data science platforms are making advanced analytics more accessible to organizations of all sizes.</p>
    `,
    author: {
      name: "James Anderson",
    },
  },
];

/**
 * Get all mock posts
 */
export function getAllMockPosts(limit?: number): Post[] {
  if (limit) {
    return mockPosts.slice(0, limit);
  }
  return mockPosts;
}

/**
 * Get a single post by slug
 */
export function getMockPostBySlug(slug: string): Post | null {
  return mockPosts.find((post) => post.slug === slug) || null;
}

