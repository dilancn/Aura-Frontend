import { Post, WordPressPost } from "./types";

/**
 * GraphQL API endpoint configuration
 */
const WORDPRESS_API_URL =
  process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
  "https://your-wordpress-site.com/graphql";

/**
 * Generic GraphQL fetch function
 */
export async function fetchGraphQL<T>(
  query: string,
  variables: Record<string, any> = {}
): Promise<T> {
  try {
    const response = await fetch(WORDPRESS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });

    if (!response.ok) {
      throw new Error(`GraphQL request failed: ${response.statusText}`);
    }

    const json = await response.json();

    if (json.errors) {
      throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
    }

    return json.data as T;
  } catch (error) {
    console.error("GraphQL fetch error:", error);
    throw error;
  }
}

/**
 * Fetch all blog posts
 */
export async function getAllPosts(limit: number = 10): Promise<Post[]> {
  const query = `
    query GetAllPosts($first: Int!) {
      posts(first: $first, where: { orderby: { field: DATE, order: DESC } }) {
        nodes {
          slug
          title
          date
          excerpt
          author {
            node {
              name
            }
          }
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
        }
      }
    }
  `;

  const data = await fetchGraphQL<{ posts: { nodes: WordPressPost[] } }>(
    query,
    { first: limit }
  );

  return data.posts.nodes.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    excerpt: post.excerpt,
    author: post.author?.node
      ? { name: post.author.node.name }
      : undefined,
    featuredImage: post.featuredImage
      ? {
          node: {
            sourceUrl: post.featuredImage.node.sourceUrl,
            altText: post.featuredImage.node.altText || post.title,
          },
        }
      : undefined,
  }));
}

/**
 * Fetch a single post by slug
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const query = `
    query GetPostBySlug($id: ID!, $idType: PostIdType!) {
      post(id: $id, idType: $idType) {
        slug
        title
        date
        excerpt
        content
        author {
          node {
            name
          }
        }
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  `;

  try {
    const data = await fetchGraphQL<{ post: WordPressPost & { content: string } }>(
      query,
      {
        id: slug,
        idType: "SLUG",
      }
    );

    if (!data.post) {
      return null;
    }

    return {
      slug: data.post.slug,
      title: data.post.title,
      date: data.post.date,
      excerpt: data.post.excerpt,
      content: data.post.content,
      author: data.post.author?.node
        ? { name: data.post.author.node.name }
        : undefined,
      featuredImage: data.post.featuredImage
        ? {
            node: {
              sourceUrl: data.post.featuredImage.node.sourceUrl,
              altText: data.post.featuredImage.node.altText || data.post.title,
            },
          }
        : undefined,
    };
  } catch (error) {
    console.error(`Error fetching post with slug ${slug}:`, error);
    return null;
  }
}


