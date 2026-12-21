const categories: Record<string, string> = {
  'responsive-web-design-basics-guide': 'responsive-design',
  'responsive-web-design-techniques': 'responsive-design',
  'responsive-web-design-best-practices-pdf': 'responsive-design',
  'what-is-ai-integration-service': 'ai-integration',
  'generative-ai-web-development-2026': 'generative-ai',
  'ai-website-builder-vs-custom-development': 'web-development',
  'ai-automation-for-business-guide': 'ai-automation',
  'ai-development-agency-how-to-choose': 'custom-ai-development',
  'ai-agents-for-business-september-2026-guide': 'ai-agents',
};

export function staticPostsForCategory<T extends { slug: string }>(posts: T[], category?: string): T[] {
  return category ? posts.filter(post => categories[post.slug] === category) : posts;
}
