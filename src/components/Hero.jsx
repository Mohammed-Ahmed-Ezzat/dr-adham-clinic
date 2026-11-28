import doctorPortrait from '../assets/dr-adham.jpg';
import { CLINIC_INFO, HERO_HIGHLIGHTS, METRICS } from '../data/clinicData';
import {
  CalendarIcon,
  CheckIcon,
  DynamicIcon,
  ShieldIcon,
  WhatsAppOutlineIcon,
} from './Icons';

export default function Hero() {
  return (
    <>
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <ShieldIcon />
              {CLINIC_INFO.doctorTitle}
            </div>
            <h1>
              اختيارك معتمد
              <br />
              <span>على الخبرة</span>
            </h1>
            <div className="hero-role">{CLINIC_INFO.heroRole}</div>
            <p className="hero-desc">
              نقدّم رعاية جراحية قائمة على التشخيص الدقيق وشرح الخيارات العلاجية بوضوح، لتتخذ قرارك
              وأنت مطمئن. خبرة أكثر من 15 سنة في الجراحة العامة وجراحات الأورام والمناظير المتقدمة.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#book">
                <CalendarIcon />
                احجز موعدك الآن
              </a>
              <a
                className="btn btn-hero-sec"
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppOutlineIcon />
                تواصل عبر WhatsApp
              </a>
            </div>
            <div className="hero-highlights">
              {HERO_HIGHLIGHTS.map((highlight) => (
                <span className="hero-hl" key={highlight}>
                  <CheckIcon />
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          <div className="portrait-wrap">
            <div className="portrait-card">
              <img
                src={doctorPortrait}
                alt="د. أدهم الشندويلي استشاري الجراحة العامة وجراحات الأورام والمناظير"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="metrics-strip">
        <div className="container">
          <div className="metrics-grid">
            {METRICS.map((metric) => (
              <div className="metric-item" key={metric.title}>
                <div className="metric-ico" aria-hidden="true">
                  <DynamicIcon name={metric.icon} />
                </div>
                <div>
                  <strong>{metric.title}</strong>
                  <span>{metric.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
