import { useRef } from 'react';
import { CLINIC_INFO, SPECIALTIES } from '../data/clinicData';
import { CheckIcon, DynamicIcon } from './Icons';

export default function Specialties({ activeSpec, onSelectSpec, onBookSpecialty }) {
  const detailRef = useRef(null);
  const current = SPECIALTIES[activeSpec] ?? SPECIALTIES[0];

  function handleSelect(index) {
    onSelectSpec(index);
    if (window.innerWidth <= 960 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  return (
    <section className="section section-alt" id="specialties">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">التخصصات والخدمات الجراحية</span>
          <h2>مجالات التخصص الدقيق</h2>
          <p>اختر التخصص للاطلاع على الحالات والإجراءات الجراحية التي نتعامل معها في العيادة.</p>
        </div>

        <div className="spec-layout">
          <div className="spec-list" id="specList" role="tablist" aria-label="التخصصات الطبية">
            {SPECIALTIES.map((spec, index) => {
              const isActive = index === activeSpec;
              return (
                <button
                  key={spec.title}
                  type="button"
                  className={`spec-btn${isActive ? ' active' : ''}`}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(index)}
                >
                  <div className="spec-btn-ico" aria-hidden="true">
                    <DynamicIcon name={spec.icon} />
                  </div>
                  <div>
                    <h3>{spec.title}</h3>
                    <p>{spec.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="spec-detail"
            id="specDetail"
            role="tabpanel"
            aria-live="polite"
            ref={detailRef}
          >
            <div className="spec-detail-head">
              <h3>{current.title}</h3>
              <span className="spec-count">{current.items.length} إجراءات متخصصة</span>
            </div>
            <p className="spec-detail-desc">{current.desc}</p>
            <ul className="proc-list">
              {current.items.map((item) => (
                <li key={item}>
                  <CheckIcon strokeWidth={2.4} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="form-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onBookSpecialty(current.title)}
              >
                احجز استشارة في {current.title}
              </button>
              <a
                className="btn btn-outline"
                href={`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(`مرحباً، أرغب في الاستفسار عن ${current.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                استفسر عبر WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
