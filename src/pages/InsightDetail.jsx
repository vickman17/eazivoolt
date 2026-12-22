import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';
import InsightCard from '../components/cards/InsightCard';
import { whatsapp, media, mediaSrcSet, MEDIA_SIZES_FULL } from '../data/site';
import { insights } from '../data/insights';
import { trackBlogView } from '../utils/analytics';
import { trackMetaBlogView } from '../utils/metaPixel';
import NotFound from './NotFound';

function BodyBlock({ block, index }) {
  switch (block.type) {
    case 'h2':
      return <h2 key={index}>{block.text}</h2>;
    case 'ul':
      return (
        <ul key={index}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'callout':
      return (
        <div className="callout" key={index}>
          <p>{block.text}</p>
        </div>
      );
    default:
      return <p key={index}>{block.text}</p>;
  }
}

export default function InsightDetail() {
  const { slug } = useParams();
  const insight = insights.find((i) => i.slug === slug);

  // Blog view — recorded whenever an article opens (title/slug/category only).
  useEffect(() => {
    if (!insight) return;
    trackBlogView({ slug: insight.slug, title: insight.title, category: insight.category });
    trackMetaBlogView({ slug: insight.slug, title: insight.title, category: insight.category });
  }, [slug]);

  if (!insight) return <NotFound />;

  const related = insights.filter((i) => i.slug !== insight.slug).slice(0, 3);
  const headerImage = media(insight.image);

  return (
    <>
      <SEO />

      <article>
        <header className="page-header" style={{ paddingBottom: 'clamp(48px, 6vw, 72px)' }}>
          <div className="page-header__bg" aria-hidden="true">
            <img src={headerImage} srcSet={mediaSrcSet(headerImage)} sizes={MEDIA_SIZES_FULL} alt="" />
          </div>
          <div className="container">
            <div className="page-header__inner">
              <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginTop: 0, marginBottom: 18 }}>
                <Link to="/insights">Insights</Link>
                <span>·</span>
                <span>{insight.category}</span>
              </nav>
              <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>{insight.title}</h1>
              <p>{insight.excerpt}</p>
              <p style={{ marginTop: 16, fontSize: '0.9rem', color: 'var(--gold)', fontWeight: 600 }}>
                {insight.category} · {insight.readTime}
              </p>
            </div>
          </div>
        </header>

        <section className="section">
          <div className="container">
            <div className="prose">
              {insight.body.map((block, i) => (
                <BodyBlock block={block} index={i} key={i} />
              ))}

              <div className="mt-40">
                <Button to="/insights" variant="outline" icon={ArrowLeft}>
                  Back to Insights
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--soft section--tight">
          <div className="container">
            <div className="cta-band" style={{ marginBottom: 'clamp(40px, 5vw, 64px)' }}>
              <div className="cta-band__inner">
                <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}>Want expert help applying this?</h2>
                <p>Talk to our team and we&apos;ll help you plan the right system for your needs.</p>
                <Button
                  href={whatsapp.enquiry('Hello Eazivoolt, I read an article on your website and have a question.')}
                  external
                  variant="gold"
                  icon={MessageCircle}
                >
                  Ask Eazivoolt
                </Button>
              </div>
            </div>

            <h2 className="mb-24" style={{ fontSize: '1.5rem' }}>
              More from Insights
            </h2>
            <div className="article-grid">
              {related.map((a, i) => (
                <InsightCard insight={a} delay={i > 0 ? String(i) : undefined} key={a.slug} />
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
