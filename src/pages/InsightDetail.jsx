import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';
import InsightCard from '../components/cards/InsightCard';
import { whatsapp, media, mediaSrcSet, MEDIA_SIZES_FULL, brand } from '../data/site';
import { useInsights } from '../data/insights';
import { articleLd, breadcrumbLd, abs } from '../data/seo';
import { trackBlogView } from '../utils/analytics';
import { trackMetaBlogView } from '../utils/metaPixel';
import NotFound from './NotFound';

const formatDate = (value) => {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' });
};

/** Pull a YouTube video ID out of a watch/youtu.be/embed/shorts/live URL. */
const extractYouTubeId = (url = '') => {
  const str = String(url).trim();
  if (!str) return '';
  if (/^[A-Za-z0-9_-]{11}$/.test(str)) return str;
  const match = str.match(/(?:v=|youtu\.be\/|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : '';
};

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
    case 'youtube': {
      const videoId = block.videoId || extractYouTubeId(block.youtubeUrl);
      if (!videoId) return null;
      return (
        <div className="video-embed" key={index}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title="YouTube video"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      );
    }
    default:
      return <p key={index}>{block.text}</p>;
  }
}

export default function InsightDetail() {
  const { slug } = useParams();
  const { list: insights, status } = useInsights();
  const insight = insights.find((i) => i.slug === slug);

  // Blog view — recorded whenever an article opens (title/slug/category only).
  useEffect(() => {
    if (!insight) return;
    trackBlogView({ slug: insight.slug, title: insight.title, category: insight.category });
    trackMetaBlogView({ slug: insight.slug, title: insight.title, category: insight.category });
  }, [slug]);

  // Hold off on the 404 until the live list has resolved, so an article
  // published after the last build doesn't flash "not found".
  if (!insight && status !== 'ready' && status !== 'error') {
    return (
      <section className="section">
        <div className="container">
          <p>Loading article…</p>
        </div>
      </section>
    );
  }

  if (!insight) return <NotFound />;

  const related = insights.filter((i) => i.slug !== insight.slug).slice(0, 3);
  const headerImage = media(insight.image);
  const published = formatDate(insight.publishedAt);

  const seoTitle = insight.seoTitle || insight.title;
  const seoDescription = insight.seoDescription || insight.excerpt;
  const canonical = insight.canonical || abs(`/insights/${insight.slug}`);
  const keywords = [insight.primaryKeyword, ...(insight.relatedKeywords || [])].filter(Boolean);
  const jsonLd = [
    articleLd(insight),
    breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Insights', path: '/insights' },
      { name: insight.title, path: `/insights/${insight.slug}` },
    ]),
  ];

  return (
    <>
      <SEO
        title={`${seoTitle} | ${brand.name}`}
        description={seoDescription}
        image={insight.socialImage || insight.image}
        type="article"
        canonical={canonical}
        ogTitle={insight.socialTitle || seoTitle}
        ogDescription={insight.socialDescription || seoDescription}
        keywords={keywords}
        publishedTime={insight.publishedAt}
        modifiedTime={insight.updatedAt || insight.publishedAt}
        noindex={!!insight.noindex}
        jsonLd={jsonLd}
      />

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
                {published ? ` · ${published}` : ''}
                {insight.author ? ` · ${insight.author}` : ''}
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
