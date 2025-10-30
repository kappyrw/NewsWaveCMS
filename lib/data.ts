import { Article, Category } from "./types";

let articles: Article[] = [
  {
    id: "1",
    title: "Breaking: Major Political Reform Announced",
    slug: "major-political-reform-announced",
    excerpt: "Government announces sweeping changes to electoral system in landmark decision that will reshape the political landscape.",
    content: `<p>In a historic announcement today, the government has unveiled a comprehensive reform package that will fundamentally transform the electoral system. The reforms, which have been in development for over two years, address long-standing concerns about representation and accessibility.</p>

<p>Key highlights of the reform include:</p>
<ul>
  <li>Introduction of ranked-choice voting in local elections</li>
  <li>Expansion of early voting periods</li>
  <li>Enhanced transparency in campaign financing</li>
  <li>Modernization of voter registration systems</li>
</ul>

<p>Political analysts suggest these changes could significantly impact future election outcomes and increase voter participation rates. Opposition leaders have expressed mixed reactions, with some praising the transparency measures while others criticize the timeline for implementation.</p>

<p>The reforms are expected to be rolled out over the next 18 months, with pilot programs beginning in select districts as early as next quarter. Citizens will have opportunities to provide feedback through public consultations scheduled for the coming weeks.</p>`,
    category: "Politics",
    author: "Sarah Johnson",
    authorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200&h=600&fit=crop",
    publishedAt: new Date("2024-10-28"),
    updatedAt: new Date("2024-10-28"),
    featured: true,
    trending: true,
  },
  {
    id: "2",
    title: "Champions League Final: Historic Victory",
    slug: "champions-league-historic-victory",
    excerpt: "Underdog team stuns favorites in penalty shootout to claim their first European championship title.",
    content: `<p>In what will be remembered as one of the greatest upsets in Champions League history, underdogs FC United defeated the heavily favored defending champions 4-3 on penalties after a thrilling 2-2 draw.</p>

<p>The match had everything: stunning goals, controversial decisions, and dramatic late equalizers. FC United took an early lead through striker Marcus Silva in the 23rd minute, but the champions responded with two goals before halftime.</p>

<p>What followed was a second half of relentless attacking football. FC United's captain, James Rodriguez, scored a spectacular long-range effort in the 88th minute to send the match to extra time. Neither team could find the winning goal in the additional 30 minutes, setting up the penalty drama.</p>

<p>Goalkeeper Thomas Mueller became the hero, saving two penalties and scoring his own to seal the historic victory. The team's coach, a first-time Champions League manager, praised his players' resilience and determination.</p>`,
    category: "Sports",
    author: "Michael Chen",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop",
    publishedAt: new Date("2024-10-27"),
    updatedAt: new Date("2024-10-27"),
    featured: true,
    trending: true,
  },
  {
    id: "3",
    title: "AI Breakthrough: New Model Surpasses Human Performance",
    slug: "ai-breakthrough-surpasses-human-performance",
    excerpt: "Revolutionary artificial intelligence system demonstrates unprecedented capabilities in complex reasoning and problem-solving tasks.",
    content: `<p>Researchers at TechLab have unveiled a groundbreaking AI model that has achieved human-level performance across a wide range of cognitive tasks, marking a significant milestone in artificial intelligence development.</p>

<p>The new system, called "ReasonAI," uses a novel architecture that combines multiple AI techniques to achieve what researchers call "general reasoning capabilities." In benchmark tests, the model outperformed humans in mathematical problem-solving, logical reasoning, and even creative tasks.</p>

<p>Dr. Emily Watson, lead researcher on the project, explained: "What makes ReasonAI different is its ability to understand context and apply knowledge across domains. It doesn't just memorize patterns—it truly reasons through problems."</p>

<p>The implications are far-reaching, with potential applications in healthcare diagnostics, scientific research, and educational tools. However, the team emphasizes the importance of responsible development and deployment, with built-in safety measures and ethical guidelines.</p>`,
    category: "Technology",
    author: "David Park",
    authorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop",
    publishedAt: new Date("2024-10-29"),
    updatedAt: new Date("2024-10-29"),
    featured: false,
    trending: true,
  },
  {
    id: "4",
    title: "Stock Market Hits Record High Amid Economic Optimism",
    slug: "stock-market-record-high",
    excerpt: "Major indices surge to all-time highs as investors respond positively to strong earnings reports and economic indicators.",
    content: `<p>Wall Street celebrated a milestone today as major stock indices reached record highs, driven by better-than-expected corporate earnings and positive economic data that suggest continued growth momentum.</p>

<p>The S&P 500 closed up 2.3%, while the Dow Jones Industrial Average gained 450 points. Technology stocks led the rally, with several major companies reporting quarterly results that exceeded analyst expectations.</p>

<p>Market analysts attribute the surge to several factors: declining inflation rates, steady job growth, and increased consumer confidence. Federal Reserve officials have hinted at maintaining current interest rates, providing further reassurance to investors.</p>

<p>"We're seeing a perfect storm of positive indicators," said Jennifer Martinez, chief economist at Global Investment Partners. "Corporate profits are strong, unemployment remains low, and consumer spending continues to drive economic expansion."</p>`,
    category: "Business",
    author: "Robert Williams",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=600&fit=crop",
    publishedAt: new Date("2024-10-29"),
    updatedAt: new Date("2024-10-29"),
    featured: false,
    trending: false,
  },
  {
    id: "5",
    title: "Blockbuster Film Breaks Opening Weekend Records",
    slug: "blockbuster-film-breaks-records",
    excerpt: "Latest superhero sequel dominates box office with stunning $300 million global debut, setting new industry benchmarks.",
    content: `<p>The highly anticipated sequel to last year's superhero hit has shattered box office records, earning an impressive $300 million worldwide in its opening weekend—the highest debut of the year.</p>

<p>The film, which features an ensemble cast and cutting-edge visual effects, drew massive crowds to theaters across 85 countries. Domestic sales accounted for $145 million, while international markets contributed the remaining $155 million.</p>

<p>Critics have praised the film's ambitious storytelling and spectacular action sequences. Audience scores remain high, with many praising the performances and emotional depth despite the large-scale spectacle.</p>

<p>"This success demonstrates that audiences still crave the theatrical experience for major event films," said studio executive Lisa Thompson. "The combination of compelling characters and stunning visuals creates something special that resonates worldwide."</p>`,
    category: "Entertainment",
    author: "Amanda Lee",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=1200&h=600&fit=crop",
    publishedAt: new Date("2024-10-28"),
    updatedAt: new Date("2024-10-28"),
    featured: false,
    trending: true,
  },
  {
    id: "6",
    title: "Breakthrough in Cancer Treatment Shows Promise",
    slug: "cancer-treatment-breakthrough",
    excerpt: "New immunotherapy approach achieves remarkable results in clinical trials, offering hope for difficult-to-treat cancers.",
    content: `<p>Medical researchers have announced promising results from a groundbreaking cancer treatment that uses the body's immune system to target and destroy tumor cells with unprecedented precision.</p>

<p>The Phase III clinical trial, involving over 500 patients with advanced-stage cancer, showed a 65% response rate—significantly higher than conventional treatments. The therapy, called CAR-T 2.0, represents a major advancement in personalized medicine.</p>

<p>Dr. Rachel Kim, principal investigator of the study, explained: "We've essentially trained the patient's own immune cells to recognize and attack cancer cells while leaving healthy tissue unharmed. The results exceed our most optimistic projections."</p>

<p>Patients in the trial reported fewer side effects compared to traditional chemotherapy, and many experienced complete remission. The treatment is expected to receive regulatory approval within the next year, potentially benefiting thousands of patients annually.</p>`,
    category: "Health",
    author: "Dr. James Foster",
    authorImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=600&fit=crop",
    publishedAt: new Date("2024-10-27"),
    updatedAt: new Date("2024-10-27"),
    featured: false,
    trending: false,
  },
];

export function getAllArticles(): Article[] {
  return articles.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticleById(id: string): Article | undefined {
  return articles.find((article) => article.id === id);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((article) => article.featured);
}

export function getTrendingArticles(): Article[] {
  return articles.filter((article) => article.trending).slice(0, 5);
}

export function getArticlesByCategory(category: Category): Article[] {
  return articles.filter((article) => article.category === category);
}

export function searchArticles(query: string): Article[] {
  const lowerQuery = query.toLowerCase();
  return articles.filter(
    (article) =>
      article.title.toLowerCase().includes(lowerQuery) ||
      article.excerpt.toLowerCase().includes(lowerQuery) ||
      article.content.toLowerCase().includes(lowerQuery)
  );
}

export function createArticle(article: Omit<Article, "id" | "publishedAt" | "updatedAt">): Article {
  const newArticle: Article = {
    ...article,
    id: String(articles.length + 1),
    publishedAt: new Date(),
    updatedAt: new Date(),
  };
  articles.unshift(newArticle);
  return newArticle;
}

export function updateArticle(id: string, updates: Partial<Article>): Article | null {
  const index = articles.findIndex((article) => article.id === id);
  if (index === -1) return null;
  
  articles[index] = {
    ...articles[index],
    ...updates,
    updatedAt: new Date(),
  };
  return articles[index];
}

export function deleteArticle(id: string): boolean {
  const index = articles.findIndex((article) => article.id === id);
  if (index === -1) return false;
  
  articles.splice(index, 1);
  return true;
}

export const categories: Category[] = [
  "Politics",
  "Sports",
  "Technology",
  "Business",
  "Entertainment",
  "Health",
];
