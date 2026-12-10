import React, { useEffect, useRef, useState } from 'react';
import { Beef, Clock3, Flame, Sparkles } from 'lucide-react';

const referenceMetrics = [
  {
    value: 3,
    suffix: '',
    label: 'FLAVOUR STAGES',
    description: 'Ingredients, seasoning and the grill each add their own character to a dish.',
  },
  {
    value: 2,
    suffix: '',
    label: 'GRILL STYLES',
    description: 'Skewers and grilled cuts are represented in this visual study of the menu.',
  },
  {
    value: 230,
    suffix: '°',
    label: 'ILLUSTRATIVE HEAT',
    description: 'The animated temperature is a visual reference, not a published ZURR recipe specification.',
  },
  {
    value: 1,
    suffix: '',
    label: 'LIVE-FIRE STUDY',
    description: 'A visual study of the charcoal grill and its smoky finish.',
  },
];

function ThermalDial({ temperature, progress }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="heat-thermal-dial" role="img" aria-label={`Thermal dial reading ${temperature} degrees Celsius`}>
      <svg viewBox="0 0 108 108" aria-hidden="true">
        <circle className="heat-thermal-track" cx="54" cy="54" r={radius} />
        <circle
          className="heat-thermal-value"
          cx="54"
          cy="54"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
        <circle className="heat-thermal-core-ring" cx="54" cy="54" r="31" />
      </svg>
      <span className="heat-thermal-value-copy"><small>GRILL TEMP</small><strong>{temperature}<i>°C</i></strong></span>
    </div>
  );
}

export default function KababHeatExperience() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [temperature, setTemperature] = useState(158);
  const [progress, setProgress] = useState(0);
  const [metricValues, setMetricValues] = useState([0, 0, 0, 0]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    setReducedMotion(prefersReduced);

    const section = sectionRef.current;
    if (!section) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.2, rootMargin: '0px 0px -7% 0px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setVideoVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVideoVisible(entry.isIntersecting);
    }, { threshold: 0.14, rootMargin: '140px 0px' });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const syncPlayback = () => {
      if (document.hidden || !videoVisible || reducedMotion) {
        video.pause();
        return;
      }
      video.play().catch(() => {});
    };
    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [videoVisible, reducedMotion]);

  useEffect(() => {
    if (!started) return undefined;
    if (reducedMotion) {
      setTemperature(230);
      setProgress(1);
      setMetricValues(referenceMetrics.map((metric) => metric.value));
      return undefined;
    }

    let frame = 0;
    let startTime = 0;
    let lastUpdate = 0;
    const duration = 3600;
    const animate = (now) => {
      if (!startTime) startTime = now;
      const raw = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - raw, 3);
      if (now - lastUpdate > 32 || raw === 1) {
        setTemperature(Math.round(158 + (230 - 158) * eased));
        setProgress(eased);
        const metricProgress = Math.min(raw * 1.35, 1);
        const metricEase = 1 - Math.pow(1 - metricProgress, 3);
        setMetricValues(referenceMetrics.map((metric) => Math.round(metric.value * metricEase)));
        lastUpdate = now;
      }
      if (raw < 1) frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [started, reducedMotion]);

  return (
    <section className="kabab-heat-section section-pad" id="heat-story" ref={sectionRef} aria-labelledby="kabab-heat-title">
      <div className="kabab-heat-inner">
        <div className="heat-story-copy">
          <span className="eyebrow"><Flame size={13} /> FIRE / HEAT / CRAFT</span>
          <p className="heat-overline">THE GRILL PROFILE / GRILL TEMP:</p>
          <div className="heat-number" aria-live="off" aria-label={`Grill temperature ${temperature} degrees Celsius`}>
            <span>{temperature}</span><small>°C</small>
          </div>
          <h2 id="kabab-heat-title">The heat rises.<br /><em>The flavour follows.</em></h2>
          <p className="heat-story-description">Live charcoal, aromatic seasoning and carefully prepared cuts give grilled dishes their smoky aroma and richly browned finish.</p>
          <div className="heat-story-facts">
            <div><Flame size={17} /><span><small>COOKING STYLE</small><strong>LIVE CHARCOAL</strong></span></div>
            <div><Clock3 size={17} /><span><small>MENU FOCUS</small><strong>SKEWERS & GRILL</strong></span></div>
            <div><Beef size={17} /><span><small>FINISH</small><strong>SMOKE & CHAR</strong></span></div>
          </div>
        </div>

        <div className="heat-visual-column">
          <div className={`heat-visual-card heat-visual-card--film${started ? ' is-heating' : ''}`} style={{ '--heat-progress': progress }}>
            <div className="heat-card-topline"><span><i /> LIVE FIRE STUDY</span><span>ZURR / 01</span></div>
            <div className="heat-film-stage">
              <video
                ref={videoRef}
                className="heat-study-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/kabab-smoke-poster.jpg"
                aria-label="A smoky charcoal grill visual for ZURR"
              >
                <source src="/media/kabab-smoke-segment.mp4" type="video/mp4" />
              </video>
              <div className="heat-film-vignette" aria-hidden="true" />
              <div className="heat-film-grain" aria-hidden="true" />
              <div className="heat-film-top-meta" aria-hidden="true"><span>FIRE / HEAT / CHAR</span><span>FIELD STUDY Nº 01</span></div>
              <div className="heat-film-thermal"><ThermalDial temperature={temperature} progress={progress} /></div>
              <div className="heat-film-bottom-meta" aria-hidden="true"><span>THE SEARSMOKE</span><span>230°C / FLAT-TOP</span></div>
              <div className="heat-film-corner" aria-hidden="true"><Sparkles size={13} /><span>HEAT IN MOTION</span></div>
            </div>
            <div className="heat-progress-row"><span>HEAT RISING</span><div className="heat-progress-track"><i style={{ width: `${progress * 100}%` }} /></div><span>{Math.round(progress * 100)}%</span></div>
          </div>
          <p className="heat-visual-caption">A charcoal-grill visual paired with an illustrative thermal dial; it does not describe a verified ZURR cooking specification.</p>
        </div>
      </div>

      <div className="smash-reference-stats" aria-label="SMASH visual reference specifications">
        {referenceMetrics.map((metric, index) => (
          <article className="smash-stat" key={metric.label}>
            <div className="smash-stat-value"><strong>{metricValues[index]}</strong><span>{metric.suffix}</span></div>
            <h3>{metric.label}</h3>
            <p>{metric.description}</p>
          </article>
        ))}
      </div>
      <p className="smash-reference-note">The temperature and counters are editorial visual effects only; they are not published ZURR recipes, portion specifications or kitchen settings.</p>
    </section>
  );
}
