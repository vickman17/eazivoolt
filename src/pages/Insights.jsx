import { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import InsightCard from '../components/cards/InsightCard';
import { media } from '../data/site';
import { useInsights } from '../data/insights';
import { trackBlogListView } from '../utils/analytics';
import { trackMetaViewContent } from '../utils/metaPixel';

const HEADER_IMAGE = media('/images/products/generator.jpg');

export default function Insights() {
  const [active, setActive] = useState('All');
  const { list: articles } = useInsights();
  const list = active === 'All' ? articles : articles.filter((i) => i.category === active);
  const cats = ['All', ...new Set(articles.map((i) => i.category).filter(Boolean))];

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
            description="Filter by topic to find the guidance you need."
          />

          <Reveal className="filters" role="tablist" aria-label="Insight categories">
            {cats.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                className={`filter-pill ${active === cat ? 'is-active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </Reveal>

          <div className="article-grid">
            {list.map((a, i) => (
              <InsightCard insight={a} delay={i % 3 ? String(i % 3) : undefined} key={a.slug} />
            ))}
          </div>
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
