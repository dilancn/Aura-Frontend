# Migration Guide: Adding WordPress Backend

This guide explains how to migrate from mock data to WordPress GraphQL when you're ready to set up the backend.

## Current Setup

The project currently uses **mock data** located in `lib/mockData.ts` for frontend development. This allows you to see and test the complete frontend without needing a WordPress backend.

## Files Using Mock Data

1. **`app/(main)/page.tsx`** - Homepage with latest blog posts
2. **`app/blog/page.tsx`** - Blog archive page
3. **`app/blog/[slug]/page.tsx`** - Single blog post page

## Migration Steps

### Step 1: Install WordPress Dependencies

When you're ready to connect to WordPress, install the GraphQL dependencies:

```bash
npm install graphql graphql-request
```

### Step 2: Set Up WordPress with WPGraphQL

1. Install WordPress
2. Install the [WPGraphQL plugin](https://www.wpgraphql.com/)
3. Configure WPGraphQL settings
4. Get your GraphQL endpoint URL (usually: `https://your-site.com/graphql`)

### Step 3: Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_WORDPRESS_API_URL=https://your-wordpress-site.com/graphql
```

### Step 4: Update Import Statements

Replace mock data imports with WordPress imports:

**In `app/(main)/page.tsx`:**
```typescript
// Change from:
import { getAllMockPosts } from "@/lib/mockData";

// To:
import { getAllPosts } from "@/lib/wordpress";
```

**In `app/blog/page.tsx`:**
```typescript
// Change from:
import { getAllMockPosts } from "@/lib/mockData";

// To:
import { getAllPosts } from "@/lib/wordpress";
```

**In `app/blog/[slug]/page.tsx`:**
```typescript
// Change from:
import { getMockPostBySlug, getAllMockPosts } from "@/lib/mockData";

// To:
import { getPostBySlug, getAllPosts } from "@/lib/wordpress";
```

### Step 5: Update Function Calls

**In `app/(main)/page.tsx`:**
```typescript
// Change from:
export default function HomePage() {
  const latestPosts = getAllMockPosts(3);
  
// To:
export default async function HomePage() {
  const latestPosts = await getAllPosts(3);
```

**In `app/blog/page.tsx`:**
```typescript
// Change from:
export default function BlogPage() {
  const posts = getAllMockPosts();
  
// To:
export default async function BlogPage() {
  const posts = await getAllPosts();
```

**In `app/blog/[slug]/page.tsx`:**
```typescript
// Change from:
export async function generateStaticParams() {
  const posts = getAllMockPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getMockPostBySlug(slug);
  
// To:
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
```

### Step 6: Handle Featured Images

The WordPress functions already handle featured images. The mock data doesn't include them, but when you switch to WordPress, featured images will automatically appear if they exist in your posts.

### Step 7: Test the Integration

1. Make sure your WordPress site is accessible
2. Verify the GraphQL endpoint is working
3. Test all pages:
   - Homepage (should show latest 3 posts)
   - Blog archive (should show all posts)
   - Individual blog posts (should show full content)

## WordPress GraphQL Queries

The WordPress functions in `lib/wordpress.ts` use these GraphQL queries:

### Get All Posts
```graphql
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
```

### Get Single Post
```graphql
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
```

## Notes

- The `lib/wordpress.ts` file is already set up and ready to use
- The `lib/types.ts` file defines the TypeScript interfaces
- Mock data can be kept for testing/development purposes
- All pages are already structured to work with WordPress data

## Troubleshooting

If you encounter issues:

1. **GraphQL endpoint not found**: Verify your WordPress URL and that WPGraphQL is installed
2. **CORS errors**: Configure CORS settings in WPGraphQL plugin
3. **Authentication errors**: Check if your WordPress site requires authentication
4. **Data format issues**: Ensure your WordPress posts match the expected structure

## Need Help?

Refer to the [WPGraphQL documentation](https://www.wpgraphql.com/docs/) for more information about setting up and using WPGraphQL.

