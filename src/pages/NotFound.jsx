import { ArrowRight, Home as HomeIcon } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you are looking for could not be found." noindex />
      <section className="section section--dark" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="container text-center" style={{ paddingTop: 80 }}>
          <span className="eyebrow eyebrow--dark" style={{ justifyContent: 'center' }}>
            Error 404
          </span>
          <h1 className="mt-16">This page could not be found</h1>
          <p className="lead mt-16 mx-auto" style={{ maxWidth: 520 }}>
            The link may be broken or the page may have moved. Let&apos;s get you back on track.
          </p>
          <div className="btn-row mt-32" style={{ justifyContent: 'center' }}>
            <Button to="/" variant="gold" size="lg" icon={HomeIcon}>
              Back to Home
            </Button>
            <Button to="/solutions" variant="ghost-light" size="lg" icon={ArrowRight} iconRight>
              Explore Solutions
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
