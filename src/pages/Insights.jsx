import { useEffect } from 'react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import InsightCard from '../components/cards/InsightCard';
import { media } from '../data/site';
import { useInsights } from '../data/insights';
import { trackBlogListView } from '../utils/analytics';
import { trackMetaViewContent } from '../utils/metaPixel';

const HEADER_IMAGE = media('/images/products/generator.jpg');

const timeOf = (article) => new Date(article.publishedAt || article.createdAt || 0).getTime();

/**
 * Group articles into one section per category, newest-first everywhere:
 * posts inside a section are ordered latest→oldest, and the sections
 * themselves are ordered by their most recent post.
 */
function groupByCategory(articles) {
  const groups = new Map();
  for (const article of articles) {
    const key = article.category || 'More';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(article);
  }
  return [...groups.entries()]
    .map(([category, items]) => ({ category, items: [...items].sort((a, b) => timeOf(b) - timeOf(a)) }))
    .sort((a, b) => timeOf(b.items[0]) - timeOf(a.items[0]));
}

export default function Insights() {
  const { list: articles } = useInsights();
  const groups = groupByCategory(articles);

  // Blog listing view — kept distinct from individual article (BlogView) views.
  useEffect(() => {
    trackBlogListView();
    trackMetaViewContent({ contentName: 'Insights', contentCategory: 'Blog', contentType: 'blog_listing' });
  }, []);

  return (
    <>
      <SEO />

      <PageHeader
        eyebrow="Insights & Education"
        title="Understand your energy before you invest"
        description="Practical, jargon-light guides on solar, batteries, inverters, sizing and buying — written to help you decide with confidence."
        image={HEADER_IMAGE}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Insights' }]}
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Knowledge centre"
            title="Guides, explained simply"
            description="Browse by topic — each section shows the latest guides first."
          />

          {groups.map(({ category, items }) => (
            <div className="insight-group" key={category}>
              <div className="insight-group__head">
                <h2 className="insight-group__title">{category}</h2>
                <span className="insight-group__count">
                  {items.length} {items.length === 1 ? 'guide' : 'guides'}
                </span>
              </div>
              <div className="article-grid">
                {items.map((a, i) => (
                  <InsightCard insight={a} delay={i % 3 ? String(i % 3) : undefined} key={a.slug} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CTABand
            title="Still have questions?"
            text="Our team is happy to explain what a good system looks like for your specific situation."
            primaryLabel="Ask a question"
          />
        </div>
      </section>
    </>
  );
}
