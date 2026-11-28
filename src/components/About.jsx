import { ABOUT_POINTS, CLINIC_INFO, PILLARS } from '../data/clinicData';
import { CheckIcon, DynamicIcon } from './Icons';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">نبذة عن الدكتور</span>
          <h2>رعاية جراحية ترتكز على العلم والوضوح</h2>
          <p>
            نؤمن بأن المريض يستحق تشخيصاً دقيقاً وفهماً كاملاً لخياراته العلاجية قبل اتخاذ أي قرار
            جراحي.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-statement">
            <h3>{CLINIC_INFO.doctorName}</h3>
            <p>
              استشاري الجراحة العامة وجراحات الأورام والمناظير المتقدمة في سوهاج، بخبرة تتجاوز 15
              عاماً في التعامل مع الحالات الجراحية الدقيقة والروتينية وفق أحدث البروتوكولات الطبية.
            </p>
            <ul className="check-list">
              {ABOUT_POINTS.map((point) => (
                <li key={point}>
                  <CheckIcon strokeWidth={2.2} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((pillar) => (
              <div className="card pillar-card" key={pillar.title}>
                <div className="pillar-ico" aria-hidden="true">
                  <DynamicIcon name={pillar.icon} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
