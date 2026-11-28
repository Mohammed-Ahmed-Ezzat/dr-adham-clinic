import { CLINIC_INFO } from '../data/clinicData';
import { ChevronUpIcon, WhatsAppSolidIcon } from './Icons';

export default function FloatingActions({ showBackToTop }) {
  return (
    <div className="floating-stack">
      <button
        type="button"
        className={`fab-top${showBackToTop ? ' show' : ''}`}
        id="backToTop"
        aria-label="العودة للأعلى"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ChevronUpIcon />
      </button>
      <a
        className="fab-wa"
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر WhatsApp"
      >
        <WhatsAppSolidIcon />
      </a>
    </div>
  );
}
