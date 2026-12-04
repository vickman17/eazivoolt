import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { mediaSrcSet, MEDIA_SIZES } from '../data/site';

/**
 * MediaCarousel — a lightweight media carousel used inside product and
 * project cards.
 *
 * Behaviour
 *  - Auto-advances every `interval` ms (default 4000).
 *  - Swipe / drag left-right to change image (touch + pointer).
 *  - Prev / next arrow buttons and tappable dots.
 *  - Pauses while hovered, focused or being touched.
 *  - Respects `prefers-reduced-motion` (no auto-play when reduced).
 *
 * `slides` is an array where each entry is a list of candidate media URLs
 * tried in order (so a slide can fall back across file extensions). A
 * candidate is rendered as a <video> when its URL ends with a video
 * extension (.mp4, .webm, .ogv, .ogg, .mov, .m4v), otherwise as an <img>.
 * Videos are muted/looping and only play while their slide is active. An
 * active video shows a faint "View full video" button that opens a modal
 * playing the video in full.
 */
export default function MediaCarousel({ slides = [], alt = '', interval = 4000, className = '' }) {
  const normalized = slides
    .map((s) => (Array.isArray(s) ? s : [s]))
    .filter((s) => s.length > 0);

  const count = normalized.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeMedia, setActiveMedia] = useState({ src: null, video: false });
  const [expanded, setExpanded] = useState(null);
  const startX = useRef(null);

  const go = (step) => setIndex((i) => (i + step + count) % count);
  const onResolve = useCallback((media) => setActiveMedia(media), []);

  // Auto-advance. Resets whenever the active slide changes.
  useEffect(() => {
    if (paused || expanded || count <= 1) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const id = setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearInterval(id);
  }, [paused, expanded, count, interval, index]);

  // Close the lightbox on Escape and lock background scroll while open.
  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setExpanded(null);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [expanded]);

  if (count === 0) return null;

  const pointX = (e) => (e.touches ? e.touches[0].clientX : e.clientX);
  const releaseX = (e) => (e.changedTouches ? e.changedTouches[0].clientX : e.clientX);

  const onStart = (e) => {
    setPaused(true);
    startX.current = pointX(e);
  };

  const onEnd = (e) => {
    if (startX.current == null) return;
    const dx = releaseX(e) - startX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    startX.current = null;
    setPaused(false);
  };

  return (
    <div
      className={`carousel ${className}`}
      role="group"
      aria-roledescription="carousel"
      aria-label={alt ? `${alt} — image gallery` : 'Image gallery'}
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      onTouchStart={onStart}
      onTouchEnd={onEnd}
      onPointerDown={onStart}
      onPointerUp={onEnd}
      onPointerCancel={onEnd}
    >
      <div className="carousel__track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {normalized.map((candidates, i) => (
          <CarouselSlide
            key={i}
            candidates={candidates}
            alt={`${alt} — ${i + 1} of ${count}`}
            active={i === index}
            onResolve={onResolve}
          />
        ))}
      </div>

      {activeMedia.video ? (
        <button
          type="button"
          className="carousel__expand"
          onClick={() => setExpanded(activeMedia.src)}
        >
          <Maximize2 size={13} aria-hidden="true" />
          View full video
        </button>
      ) : null}

      {count > 1 ? (
        <>
          <button
            type="button"
            className="carousel__btn carousel__btn--prev"
            aria-label="Previous image"
            onClick={() => go(-1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="carousel__btn carousel__btn--next"
            aria-label="Next image"
            onClick={() => go(1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <div className="carousel__dots">
            {normalized.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`carousel__dot ${i === index ? 'is-active' : ''}`}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </>
      ) : null}

      {expanded
        ? createPortal(
            <div
              className="video-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={alt ? `${alt} — video` : 'Video'}
            >
              <div className="video-lightbox__backdrop" onClick={() => setExpanded(null)} />
              <div className="video-lightbox__dialog">
                <button
                  type="button"
                  className="video-lightbox__close"
                  aria-label="Close video"
                  onClick={() => setExpanded(null)}
                >
                  <X size={20} aria-hidden="true" />
                </button>
                {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                <video className="video-lightbox__video" src={expanded} controls autoPlay playsInline />
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}

const VIDEO_RE = /\.(mp4|webm|ogv|ogg|mov|m4v)(\?|#|$)/i;
const isVideo = (url) => typeof url === 'string' && VIDEO_RE.test(url);

/** A single slide that walks its candidate URLs on load error. */
function CarouselSlide({ candidates, alt, active, onResolve }) {
  const [idx, setIdx] = useState(0);
  const videoRef = useRef(null);
  const src = candidates[Math.min(idx, candidates.length - 1)];
  const video = isVideo(src);
  const srcSet = video ? undefined : mediaSrcSet(src);

  // Only the active slide's video plays; others are paused.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (active) {
      const result = el.play();
      if (result && typeof result.catch === 'function') result.catch(() => {});
    } else {
      el.pause();
    }
  }, [active, src, video]);

  // Report the resolved media up so the parent can offer "View full video".
  useEffect(() => {
    if (active) onResolve({ src, video });
  }, [active, src, video, onResolve]);

  const next = () => setIdx((v) => Math.min(v + 1, candidates.length - 1));

  return (
    <div className="carousel__slide" aria-hidden={!active}>
      {video ? (
        <video
          ref={videoRef}
          className="carousel__video"
          src={src}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={active ? alt : undefined}
          onError={next}
        />
      ) : (
        <img
          src={src}
          srcSet={srcSet}
          sizes={MEDIA_SIZES}
          alt={active ? alt : ''}
          loading={active ? 'eager' : 'lazy'}
          onError={next}
        />
      )}
    </div>
  );
}
