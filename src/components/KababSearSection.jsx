import React, { useEffect, useRef } from 'react';

export default function KababSearSection() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    let visible = false;
    const syncPlayback = () => {
      if (document.hidden || !visible) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    let observer;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncPlayback();
      }, { threshold: 0.16, rootMargin: '100px 0px' });
      observer.observe(video);
    } else {
      visible = true;
      syncPlayback();
    }

    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <section className="sear-feature-section section-pad" aria-labelledby="sear-feature-title" id="the-sear">
      <div className="sear-feature-shell">
        <div className="sear-feature-copy">
          <div className="sear-feature-number">04</div>
          <span className="eyebrow">ZURR GRILL STUDY / 04</span>
          <h2 id="sear-feature-title">The sear.<br /><em>Where the fire leaves its mark.</em></h2>
          <p>A close-up study of live-fire grilling, gentle smoke and the textures associated with charcoal-cooked dishes. Actual preparation varies by menu item.</p>
          <div className="sear-feature-meta"><span>LIVE CHARCOAL</span><i /><span>SMOKE · HEAT · CHAR</span></div>
          <span className="sear-feature-footnote">A visual tribute to the heat, smoke and atmosphere of the grill.</span>
        </div>

        <div className="sear-feature-visual" role="group" aria-label="Kabab searing over a charcoal grill">
          <div className="sear-feature-frame">
            <video
              ref={videoRef}
              className="sear-feature-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/kabab-sear-poster.jpg"
              aria-label="Kabab patties searing over a charcoal grill"
            >
              <source src="/media/kabab-sear-grill.mp4" type="video/mp4" />
            </video>
            <div className="sear-feature-video-shade" aria-hidden="true" />
            <div className="sear-feature-caption" aria-hidden="true"><span>04 / THE SEAR</span><span>CHARCOAL GRILL</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
