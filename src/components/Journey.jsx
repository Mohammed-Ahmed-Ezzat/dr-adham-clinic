import { JOURNEY_STEPS } from '../data/clinicData';

export default function Journey() {
  return (
    <section className="section" id="journey">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">رحلة المريض</span>
          <h2>خطوات الرعاية من الكشف حتى التعافي</h2>
          <p>مسار واضح ومنظم يضع سلامة المريض وراحته النفسية والجسدية في المقدمة.</p>
        </div>

        <div className="steps-grid">
          {JOURNEY_STEPS.map((step) => (
            <div className="card step-card" key={step.num}>
              <span className="step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
