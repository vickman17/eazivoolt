import { ArrowRight, Check, MessageCircle, Users, Truck, Wrench, Building2, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import FAQ from '../components/FAQ';
import MediaCarousel from '../components/MediaCarousel';
import { media, mediaSrcSet, MEDIA_SIZES_HALF, whatsapp } from '../data/site';
import { faqs } from '../data/seo';

const HEADER_IMAGE = media('/images/products/jamespro.mp4');
const SPEC_IMAGE = media('/images/products/lifepo4.webp');

/* "Why partner" card media — supports images AND video.
   Each entry is one carousel slide; a slide is a single URL or a list of
   fallback URLs. A slide whose file ends in a video extension (.mp4,
   .webm, .mov, .m4v) renders as a video with a "View full video" button.
   Local files are recommended, e.g.
     ['/images/products/mono.jpg'],
     ['/videos/partnership.mp4'],                                  */
const PARTNER_MEDIA = [[HEADER_IMAGE]];

const TRACKS = [
  {
    icon: Truck,
    title: 'Distribution & resale',
    text: 'Stock and resell genuine solar panels, hybrid inverters, lithium batteries, streetlights and accessories with nationwide supply.',
  },
  {
    icon: Wrench,
    title: 'Installer network',
    text: 'Electrical and solar contractors who want correctly specified components and design collaboration for their projects.',
  },
  {
    icon: Building2,
    title: 'Projects & procurement',
    text: 'Developers, estates and organisations that need a supply and coordination partner for larger solar requirements.',
  },
  {
    icon: Users,
    title: 'Estate & community energy',
    text: 'Community and estate initiatives — including solar streetlighting — that need reliable supply and technical support.',
  },
];

const BENEFITS = [
  'Genuine, warranty-backed components supplied to specification',
  'System design and sizing collaboration',
  'Installation and project coordination support',
  'Technical guidance from our team',
  'Nationwide supply and delivery',
];

const WHO = [
  'Solar and electrical installers',
  'Equipment resellers and retailers',
  'Estates and facilities managers',
  'Developers and contractors',
  'Organisations running solar projects',
];

const STEPS = [
  { num: '01', title: 'Reach out', text: 'Tell us about your business and what you need from a solar partner.' },
  { num: '02', title: 'Discuss', text: 'We explore the right arrangement — supply, design, installation or a mix.' },
  { num: '03', title: 'Agree', text: 'We settle clear terms, product scope and support expectations.' },
  { num: '04', title: 'Supply & support', text: 'We supply on spec and stay available with ongoing technical support.' },
];

export default function Partnership() {
  return (
    <>
      <SEO />

      <PageHeader
        eyebrow="Partnership"
        title="Partner with Eazivoolt"
        description="Whether you install, resell, build or manage energy — we supply genuine solar components, design collaboration and technical support to help you deliver."
        image={HEADER_IMAGE}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Partnership' }]}
      />

      {/* ---------- Intro ---------- */}
      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow">Why partner</span>
              <h2 style={{ marginTop: 14 }}>Reliable products, backed by real technical support</h2>
              <p className="lead mt-16">
                Eazivoolt is a Nigerian solar energy brand and a subsidiary of EaziPlux Africa. We supply
                genuine solar equipment and work with partners across installation, resale, projects and
                community energy.
              </p>
              <p className="mt-16">
                A good partnership is more than a price list. We help our partners specify the right
                components, coordinate installations and stay supported long after the supply is delivered.
              </p>
              <ul className="check-list">
                {BENEFITS.map((item) => (
                  <li key={item}>
                    <Check size={18} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="btn-row mt-32">
                <Button
                  href={whatsapp.enquiry('Hello Eazivoolt, I would like to discuss a partnership.')}
                  external
                  variant="gold"
                  icon={MessageCircle}
                >
                  Start a conversation
                </Button>
                <Button to="/products" variant="outline" icon={ArrowRight} iconRight>
                  See our products
                </Button>
              </div>
            </Reveal>
            <Reveal className="split__media" delay="1">
              <MediaCarousel slides={PARTNER_MEDIA} alt="A solar supply partnership discussion" />
              <div className="split__badge">
                <ShieldCheck size={26} aria-hidden="true" />
                <div>
                  <strong>Genuine supply</strong>
                  <span>Specified to work together</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Partnership tracks ---------- */}
      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="Ways to partner"
            title="Find the partnership that fits your work"
            description="We shape each arrangement around your business — supply, design, installation or all three."
            center
          />
          <div className="grid grid--2">
            {TRACKS.map((t, i) => (
              <Reveal className="card" delay={i > 0 ? String(i % 2 || 1) : undefined} key={t.title}>
                <span className="card-icon">
                  <t.icon size={26} aria-hidden="true" />
                </span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Who it's for ---------- */}
      <section className="section">
        <div className="container">
          <div className="split split--reverse">
            <Reveal className="split__media" delay="1">
              <img
                src={SPEC_IMAGE}
                srcSet={mediaSrcSet(SPEC_IMAGE)}
                sizes={MEDIA_SIZES_HALF}
                alt="Partners reviewing a solar specification"
                loading="lazy"
              />
            </Reveal>
            <Reveal>
              <span className="eyebrow">Who it&apos;s for</span>
              <h2 style={{ marginTop: 14 }}>Built for people who deliver solar</h2>
              <p className="lead mt-16">
                If you need dependable solar products and a partner who understands the technical side, we
                would like to work with you.
              </p>
              <ul className="check-list">
                {WHO.map((item) => (
                  <li key={item}>
                    <Check size={18} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="How it works"
            title="A straightforward way to get started"
            description="From first message to ongoing supply and support."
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

      {/* ---------- FAQ ---------- */}
      <section className="section">
        <div className="container">
          <FAQ eyebrow="Partnership FAQ" title="Questions about partnering with us" items={faqs.partnership} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CTABand
            title="Let's build something together"
            text="Tell us about your business and how you would like to work with Eazivoolt. We will take it from there."
            primaryLabel="Become a partner"
            primaryHref={whatsapp.enquiry('Hello Eazivoolt, I would like to become a partner.')}
          />
        </div>
      </section>
    </>
  );
}
