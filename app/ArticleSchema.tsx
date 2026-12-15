import lastmod from "./lastmod.json";
import published from "./published.json";

const BASE = "https://lacy.sh";

interface ArticleSchemaProps {
  /** Route path, e.g. "/vs/warp". */
  path: string;
  /** Source file the dates come from, relative to the repo root. */
  source: string;
  headline: string;
}

export function ArticleSchema({ path, source, headline }: ArticleSchemaProps) {
  const dates: Record<string, string> = lastmod;
  const firsts: Record<string, string> = published;
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline,
    url: `${BASE}${path}`,
    datePublished: firsts[source],
    dateModified: dates[source],
    author: { "@type": "Person", name: "Lacy Morrow", url: "https://lacymorrow.com" },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
