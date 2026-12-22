import { useEffect } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import Icon from '../components/Icon';
import SolutionCard from '../components/cards/SolutionCard';
import { whatsapp } from '../data/site';
import { solutions, getSolution } from '../data/solutions';
import { trackViewContent } from '../utils/analytics';
import { trackMetaViewContent } from '../utils/metaPixel';
import NotFound from './NotFound';

const STEPS = [
  { num: '01', title: 'Consultation', text: 'We start with your needs — appliances, usage, site and goals.' },
  { num: '02', title: 'Sizing & specification', text: 'We calculate the right capacity and specify matched components.' },
  { num: '03', title: 'Supply & installation', text: 'We supply genuine equipment and coordinate a safe installation.' },
  { num: '04', title: 'Support', text: 'We hand over clearly and stay available for guidance and maintenance.' },
];

export default function SolutionDetail() {
  const { slug } = useParams();
  const solution = getSolution(slug);

  // Content view — a solution page was viewed (title only, no customer data).
  useEffect(() => {
    if (solution) {
      trackViewContent({ contentName: solution.title, contentCategory: 'Solution' });
      trackMetaViewContent({ contentName: solution.title, contentCategory: 'Solution' });
    }
  }, [slug]);

  if (!solution) return <NotFound />;

  const related = solutions.filter((s) => s.slug !== solution.slug).slice(0, 3);

  return (
    <>
      <SEO />

      <PageHeader
        eyebrow="Solution"
        title={solution.title}
        description={solution.summary}
        image={solution.image}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Solutions', to: '/solutions' },
          { label: solution.title },
        ]}
      />

      {/* ---------- Overview ---------- */}
      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal className="split__media">
              <img src={solution.image} alt={solution.title} loading="lazy" />
              <div className="split__badge">
                <Icon name={solution.icon} size={26} />
                <div>
                  <strong style={{ fontSize: '0.92rem' }}>{solution.tagline}</strong>
                </div>
              </div>
            </Reveal>
            <Reveal delay="1">
              <span className="eyebrow">{solution.title}</span>
              <h2 style={{ marginTop: 14 }}>{solution.tagline}</h2>
              <p className="lead mt-16">{solution.description}</p>
              <ul className="check-list">
                {solution.includes.map((item) => (
                  <li key={item}>
                    <Check size={18} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="btn-row mt-32">
                <Button
                  href={whatsapp.enquiry(`Hello Eazivoolt, I'm interested in: ${solution.title}.`)}
                  external
                  variant="gold"
                  icon={MessageCircle}
                >
                  Request Consultation
                </Button>
                <Button to="/products" variant="outline" icon={ArrowRight} iconRight>
                  Browse products
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="How it works"
            title="A simple path from question to dependable power"
            description={`How Eazivoolt delivers ${solution.title.toLowerCase()} across Nigeria.`}
            center
          />
          <div className="process">
            {STEPS.map((step, i) => (
              <Reveal className="process-step" delay={i > 0 ? String(i) : undefined} key={step.num}>
                <span className="process-step__num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Related ---------- */}
      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="Explore more"
            title="Other ways we can help"
            description="Eazivoolt covers the full solar journey — from consultation to long-term support."
          />
          <div className="grid grid--3">
            {related.map((s, i) => (
              <Reveal delay={i % 3 ? String(i % 3) : undefined} key={s.slug}>
                <SolutionCard solution={s} />
              </Reveal>
            ))}
          </div>
          <p className="mt-32" style={{ fontSize: '0.9rem' }}>
            <Link to="/solutions" className="btn btn--link">
              View all solutions
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CTABand
            title={`Ready to talk about ${solution.title.toLowerCase()}?`}
            text="Share your needs and our team will help you understand the right approach — no obligation, no pressure."
          />
        </div>
      </section>
    </>
  );
}
