import { FAQS } from '../data/clinicData';
import { ChevronDownIcon } from './Icons';

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="section-eyebrow">إجابات سريعة</span>
          <h2>الأسئلة الشائعة</h2>
          <p>أبرز الاستفسارات التي يطرحها المرضى قبل زيارة العيادة أو قبل إجراء الجراحة.</p>
        </div>

        <div className="faq-wrap">
          {FAQS.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary>
                <span>{item.question}</span>
                <ChevronDownIcon />
              </summary>
              <div className="faq-body">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
