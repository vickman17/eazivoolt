import { Target, Eye, ArrowRight, Check, Compass, ShieldCheck, Sparkles, Users, Leaf, Award } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import { img, whatsapp } from '../data/site';

const HEADER_IMAGE = img(
  'Wide view of a solar installation team reviewing plans on site in Nigeria, professional documentary photography, warm afternoon light',
  'landscape_16_9'
);
const STORY_IMAGE = img(
  'Modern solar-powered home in Nigeria with rooftop panels at sunrise, premium architectural photography, calm and aspirational',
  'landscape_4_3'
);
const MISSION_IMAGE = img(
  'Solar technician and engineer studying a solar array in the field, tablets and safety gear, focused and professional',
  'landscape_4_3'
);

const VALUES = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We recommend honestly and specify precisely — even when a smaller system is the right answer.' },
  { icon: Sparkles, title: 'Quality', text: 'Genuine, warranty-backed components only. Reliability is not negotiable.' },
  { icon: Compass, title: 'Clarity', text: 'Plain-language advice and transparent specifications you can actually understand.' },
  { icon: Users, title: 'Partnership', text: 'We support you beyond the sale — from first question to long-term maintenance.' },
  { icon: Leaf, title: 'Sustainability', text: 'Cleaner, more dependable power for homes, businesses and communities.' },
  { icon: Award, title: 'Excellence', text: 'Tidy installations, careful workmanship and a standard we stand behind.' },
];

const APPROACH = [
  { num: '01', title: 'Understand', text: 'We start with your appliances, usage and goals — never with a product.' },
  { num: '02', title: 'Design & specify', text: 'We size the system accurately and specify the right components to match.' },
  { num: '03', title: 'Supply & install', text: 'We supply genuine equipment and coordinate a safe, tidy installation.' },
  { num: '04', title: 'Support', text: 'We hand over clearly and stay available for guidance and maintenance.' },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Eazivoolt, a subsidiary of EaziPlux Africa, is a Nigerian solar energy brand built on honest consultation, quality components and dependable installations — learn our story, mission, vision and values."
        image={HEADER_IMAGE}
      />

      <PageHeader
        eyebrow="About Eazivoolt"
        title="An energy brand built on trust, quality and clarity"
        description="We exist to make dependable, clean energy simple to understand and straightforward to adopt — for homes, businesses and communities across Nigeria."
        image={HEADER_IMAGE}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* ---------- Brand story ---------- */}
      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow">Our story</span>
              <h2 style={{ marginTop: 14 }}>Solar energy, done properly</h2>
              <p className="lead mt-16">
                Eazivoolt began with a simple observation: too many solar installations under-deliver
                because they are sold as products rather than designed as systems. We set out to change that.
              </p>
              <p className="mt-16">
                We are a Nigerian solar energy brand offering solutions, distribution, consultation and project
                coordination. Our work sits at the intersection of technical accuracy and genuine service — we
                help people understand their energy, then deliver systems that perform, backed by quality
                components and dependable support.
              </p>
              <p className="mt-16">
                Whether it is a family reducing its dependence on unreliable power, a business protecting its
                operations, or an estate lighting its roads, our approach is the same: understand first,
                specify precisely, and deliver with care.
              </p>
            </Reveal>
            <Reveal className="split__media" delay="1">
              <img src={STORY_IMAGE} alt="A solar-powered home in Nigeria at sunrise" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Mission & Vision ---------- */}
      <section className="section section--soft">
        <div className="container">
          <div className="grid grid--2">
            <Reveal className="card">
              <span className="card-icon">
                <Target size={26} aria-hidden="true" />
              </span>
              <h3>Our Mission</h3>
              <p>
                To power a better energy experience for homes and businesses across Nigeria by delivering
                correctly designed solar systems, genuine components and dependable support — making clean,
                reliable energy accessible and easy to trust.
              </p>
            </Reveal>
            <Reveal className="card" delay="1">
              <span className="card-icon">
                <Eye size={26} aria-hidden="true" />
              </span>
              <h3>Our Vision</h3>
              <p>
                To become one of Africa&apos;s most trusted solar energy brands — recognised for technical
                excellence, honest guidance and installations that quietly deliver, year after year.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Values ---------- */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What we stand for"
            title="Values that shape every system we deliver"
            description="These principles guide how we advise, supply, install and support."
            center
          />
          <div className="grid grid--3">
            {VALUES.map((v, i) => (
              <Reveal className="value-card" delay={i % 3 ? String(i % 3) : undefined} key={v.title}>
                <v.icon size={28} strokeWidth={1.8} aria-hidden="true" />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Approach ---------- */}
      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="Our approach"
            title="A clear, four-step way of working"
            description="A simple process designed to remove guesswork and deliver a system that fits."
            center
          />
          <div className="process">
            {APPROACH.map((step, i) => (
              <Reveal className="process-step" delay={i > 0 ? String(i) : undefined} key={step.num}>
                <span className="process-step__num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Commitment split ---------- */}
      <section className="section section--cream">
        <div className="container">
          <div className="split split--reverse">
            <Reveal className="split__media" delay="1">
              <img src={MISSION_IMAGE} alt="Engineers reviewing a solar array in the field" loading="lazy" />
            </Reveal>
            <Reveal>
              <span className="eyebrow">Our commitment</span>
              <h2 style={{ marginTop: 14 }}>We would rather be right than simply fast</h2>
              <p className="lead mt-16">
                Good solar systems are not the biggest ones — they are the ones that match your needs. That
                means asking the right questions, sizing carefully and specifying honestly.
              </p>
              <ul className="check-list">
                <li>
                  <Check size={18} aria-hidden="true" />
                  No pressure selling — clear options and honest recommendations
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  Transparent specifications so you know exactly what you are buying
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  Genuine, warranty-backed equipment from trusted sources
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  Support that continues well after installation
                </li>
              </ul>
              <div className="btn-row mt-32">
                <Button
                  href={whatsapp.enquiry('Hello Eazivoolt, I would like to discuss my energy needs.')}
                  external
                  variant="gold"
                  icon={ArrowRight}
                  iconRight
                >
                  Talk to us
                </Button>
                <Button to="/projects" variant="outline">
                  See our work
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CTABand
            title="Let's design the right system for you"
            text="Share your needs and our team will help you understand the best solar solution for your home or business."
          />
        </div>
      </section>
    </>
  );
}
