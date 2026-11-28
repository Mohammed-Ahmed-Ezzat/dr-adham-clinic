import { CLINIC_INFO, SPECIALTIES } from '../data/clinicData';
import {
  BrandShieldIcon,
  ClockIcon,
  FacebookIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppOutlineIcon,
} from './Icons';

export default function Footer({ onJumpSpecialty }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <div className="brand-mark" aria-hidden="true">
                <BrandShieldIcon />
              </div>
              <div>
                <strong>{CLINIC_INFO.doctorName}</strong>
                <span>{CLINIC_INFO.doctorTitle}</span>
              </div>
            </div>
            <p className="footer-desc">
              رعاية جراحية قائمة على التشخيص الدقيق وشرح الخيارات العلاجية بوضوح، لتتخذ قرارك وأنت
              مطمئن.
            </p>
            <div className="social-row">
              <a
                className="social-btn"
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                className="social-btn"
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppOutlineIcon />
              </a>
              <a className="social-btn" href={CLINIC_INFO.phoneHref} aria-label="اتصال هاتفي">
                <PhoneIcon />
              </a>
            </div>
          </div>

          <div>
            <div className="footer-title">التخصصات الجراحية</div>
            <ul className="footer-links">
              {SPECIALTIES.map((spec, index) => (
                <li key={spec.title}>
                  <a href="#specialties" onClick={() => onJumpSpecialty(index)}>
                    {spec.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-title">العيادة والمواعيد</div>
            <ul className="footer-links">
              <li className="footer-info-item">
                <PinIcon />
                <span>سوهاج، ميدان العروبة، أبراج المهندس، أعلى صيدلية المهندس</span>
              </li>
              <li className="footer-info-item">
                <ClockIcon />
                <span>{CLINIC_INFO.hoursShort}</span>
              </li>
              <li className="footer-info-item">
                <PhoneIcon />
                <a href={CLINIC_INFO.phoneHref} dir="ltr" className="footer-phone">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
            <a href="#book" className="footer-cta">
              احجز موعدك الآن
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© د. أدهم الشندويلي — جميع الحقوق محفوظة.</span>
          <span className="footer-credit" dir="ltr">
            Developed by Mohammed Ahmed Ezzat
          </span>
          <span>المحتوى التوعوي بالموقع إرشادي ولا يُغني عن الاستشارة الطبية المباشرة.</span>
        </div>
      </div>
    </footer>
  );
}
