import type { Post, NewsletterResponse } from "./types";

/**
 * Future WordPress GraphQL client interface
 * This defines the contract for the API client that will be implemented
 * when the WordPress backend is ready.
 * 
 * @example
 * const client = createWordPressClient();
 * const posts = await client.getPosts({ limit: 10 });
 */
export interface WordPressClient {
  /**
   * Fetch all posts with optional filters
   */
  getPosts: (options?: { limit?: number; offset?: number }) => Promise<Post[]>;
  
  /**
   * Fetch a single post by slug
   */
  getPost: (slug: string) => Promise<Post | null>;
  
  /**
   * Subscribe an email to the newsletter
   */
  subscribeNewsletter: (email: string) => Promise<NewsletterResponse>;
  
  /**
   * Submit a contact form
   */
  submitContactForm: (data: {
    name: string;
    email: string;
    message: string;
  }) => Promise<{ success: boolean; message?: string }>;
}

/**
 * Mock implementation of the WordPress client
 * Uses local mock data until the real WordPress GraphQL endpoint is available
 * 
 * @returns A mock client that returns empty/mock responses
 */
export function createMockClient(): WordPressClient {
  return {
    getPosts: async () => {
      // TODO: Replace with actual GraphQL query
      // Currently returns empty array, use mockData.ts for development
      return [];
    },
    
    getPost: async () => {
      // TODO: Replace with actual GraphQL query
      return null;
    },
    
    subscribeNewsletter: async (email: string) => {
      // TODO: Replace with actual GraphQL mutation
      console.log("[Mock] Newsletter subscription for:", email);
      return { success: true, message: "Subscribed successfully" };
    },
    
    submitContactForm: async (data) => {
      // TODO: Replace with actual GraphQL mutation
      console.log("[Mock] Contact form submission:", data);
      return { success: true, message: "Message sent successfully" };
    },
  };
}

/**
 * Get the WordPress client instance
 * In production, this would initialize the real GraphQL client
 * For now, it returns the mock client
  */
export function getWordPressClient(): WordPressClient {
  return createMockClient();
}
