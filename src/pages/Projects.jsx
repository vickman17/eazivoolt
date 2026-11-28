import { useState } from 'react';
import { ArrowRight, Info, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import ProjectCard from '../components/cards/ProjectCard';
import { img, whatsapp } from '../data/site';
import { projects, projectCategories, projectShowcase } from '../data/projects';

const HEADER_IMAGE = img(
  'Large solar installation in progress on a commercial rooftop in Nigeria, panels and cranes, wide documentary aerial view, warm light',
  'landscape_16_9'
);

const CATEGORY_LABEL = Object.fromEntries(projectCategories.map((c) => [c.slug, c.label]));

export default function Projects() {
  const [active, setActive] = useState('all');
  const list = active === 'all' ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <SEO
        title="Projects"
        description="Explore the types of solar projects Eazivoolt designs, supplies and coordinates — residential, commercial, institutional, streetlighting and hybrid systems."
        image={HEADER_IMAGE}
      />

      <PageHeader
        eyebrow="Projects & Portfolio"
        title="Solar work, managed end to end"
        description="From rooftop arrays to battery rooms and solar streetlighting — we design, supply and coordinate installations to a consistent standard."
        image={HEADER_IMAGE}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
      />

      {/* ---------- Showcase of project types ---------- */}
      <section className="section section--tight section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="What we deliver"
            title="The kinds of projects we take on"
            description="Illustrative examples of the project types our services cover."
            center
          />
          <div className="grid grid--3">
            {projectShowcase.map((p, i) => (
              <Reveal className="card card--flush" delay={i > 0 ? String(i) : undefined} key={p.title}>
                <div className="card-media">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="card-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Portfolio (placeholders) ---------- */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured projects"
            description="Filter by category. Entries marked as awaiting content will be replaced with real Eazivoolt project details and photos."
          />

          <Reveal className="placeholder-note mb-24">
            <Info size={16} aria-hidden="true" />
            These entries are placeholders. We never publish unverified projects, clients or testimonials — real
            project content will appear here when confirmed.
          </Reveal>

          <div className="filters" role="tablist" aria-label="Project categories">
            {projectCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active === cat.slug}
                className={`filter-pill ${active === cat.slug ? 'is-active' : ''}`}
                onClick={() => setActive(cat.slug)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="gallery">
            {list.map((p, i) => (
              <ProjectCard
                project={{ ...p, category: CATEGORY_LABEL[p.category] || p.category }}
                delay={i % 3 ? String(i % 3) : undefined}
                key={p.id}
              />
            ))}
          </div>

          {list.length === 0 ? (
            <p className="text-center mt-32">No projects in this category yet.</p>
          ) : null}
        </div>
      </section>

      {/* ---------- Dark feature band ---------- */}
      <section className="section section--dark">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow eyebrow--dark">Project coordination</span>
              <h2 style={{ marginTop: 14 }}>One team, from first plan to final handover</h2>
              <p className="lead mt-16">
                We coordinate the moving parts of an installation — site readiness, supply, mounting, wiring,
                safety and commissioning — so you deal with one accountable team.
              </p>
              <div className="btn-row mt-32">
                <Button
                  href={whatsapp.enquiry('Hello Eazivoolt, I would like to discuss a solar project.')}
                  external
                  variant="gold"
                  icon={MessageCircle}
                >
                  Discuss a project
                </Button>
                <Button to="/solutions" variant="ghost-light" icon={ArrowRight} iconRight>
                  See solutions
                </Button>
              </div>
            </Reveal>
            <Reveal className="split__media split__media--dark" delay="1">
              <img
                src={img(
                  'Project manager reviewing solar installation plans with technicians on site, hard hats, professional documentary photography',
                  'landscape_4_3'
                )}
                alt="Project coordination on a solar installation site"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CTABand
            title="Have a project in mind?"
            text="Share the details and we will help you scope it — sizing, components, coordination and support."
            primaryLabel="Start your project"
          />
        </div>
      </section>
    </>
  );
}
