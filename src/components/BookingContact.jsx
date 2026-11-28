import { useEffect, useState } from 'react';
import { BOOKING_OPTIONS, CLINIC_INFO } from '../data/clinicData';
import {
  ClockIcon,
  LockIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppOutlineIcon,
} from './Icons';

export default function BookingContact({
  selectedSpecialty,
  onSelectSpecialty,
  nameInputRef,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState({ text: '', isError: false });
  const [phoneCopied, setPhoneCopied] = useState(false);

  useEffect(() => {
    if (!phoneCopied) return undefined;
    const timer = setTimeout(() => setPhoneCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [phoneCopied]);

  function buildBookingMessage() {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName || !trimmedPhone) return null;

    const formattedDate = date ? date.replace('T', ' الساعة ') : 'غير محدد';
    let message = `طلب حجز موعد — عيادة د. أدهم الشندويلي\nالاسم: ${trimmedName}\nالهاتف: ${trimmedPhone}\nالتخصص: ${selectedSpecialty}\nالموعد المفضل: ${formattedDate}`;
    const trimmedNotes = notes.trim();
    if (trimmedNotes) {
      message += `\nملاحظات: ${trimmedNotes}`;
    }
    return message;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const message = buildBookingMessage();
    if (!message) {
      setStatus({
        text: 'يرجى إدخال اسم المريض ورقم الهاتف أولاً.',
        isError: true,
      });
      return;
    }

    setStatus({
      text: 'تم تجهيز طلب الحجز بنجاح، وجارٍ فتح WhatsApp للإرسال إلى العيادة.',
      isError: false,
    });
    window.open(
      `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
  }

  function handleCopyBooking() {
    const message = buildBookingMessage();
    if (!message) {
      setStatus({
        text: 'أدخل الاسم ورقم الهاتف لنسخ بيانات الطلب.',
        isError: true,
      });
      return;
    }

    navigator.clipboard?.writeText(message).then(() => {
      setStatus({
        text: 'تم نسخ تفاصيل الحجز إلى الحافظة.',
        isError: false,
      });
    });
  }

  function handleCopyPhone() {
    navigator.clipboard?.writeText(CLINIC_INFO.phoneDisplay).then(() => {
      setPhoneCopied(true);
    });
  }

  return (
    <section className="section section-alt" id="book">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">الحجز والتواصل</span>
          <h2>احجز موعدك في عيادة سوهاج</h2>
          <p>املأ بياناتك الأساسية وسيتواصل معك فريق العيادة لتأكيد الموعد المناسب.</p>
        </div>

        <div className="book-grid" id="contact">
          <div className="card form-card">
            <h3 className="card-title card-title--spaced">نموذج طلب حجز موعد</h3>
            <form id="bookForm" className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="fName">اسم المريض</label>
                  <input
                    ref={nameInputRef}
                    id="fName"
                    name="n"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="الاسم ثلاثي"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="fPhone">رقم الهاتف</label>
                  <input
                    id="fPhone"
                    name="p"
                    type="tel"
                    required
                    dir="ltr"
                    autoComplete="tel"
                    placeholder="01xxxxxxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="fSpec">التخصص أو سبب الزيارة</label>
                  <select
                    id="fSpec"
                    name="s"
                    value={selectedSpecialty}
                    onChange={(e) => onSelectSpecialty(e.target.value)}
                  >
                    {BOOKING_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="fDate">الموعد المفضل</label>
                  <input
                    id="fDate"
                    name="d"
                    type="datetime-local"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="fNotes">ملاحظات مختصرة (اختياري)</label>
                <textarea
                  id="fNotes"
                  name="notes"
                  rows="2"
                  placeholder="مثلاً: كشف أول مرة / متابعة بعد عملية"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="privacy-note">
                <LockIcon />
                <span>يرجى عدم كتابة تفاصيل مرضية حساسة هنا؛ تُستخدم البيانات لتأكيد الحجز فقط.</span>
              </div>

              <div className="form-actions">
                <button className="btn btn-navy btn-flex" type="submit">
                  <WhatsAppOutlineIcon />
                  إرسال الطلب عبر WhatsApp
                </button>
                <button
                  className="btn btn-outline"
                  type="button"
                  id="copyBookingBtn"
                  onClick={handleCopyBooking}
                >
                  نسخ بيانات الطلب
                </button>
              </div>

              <p
                id="formStatus"
                className={`form-status${status.isError ? ' form-status--error' : ''}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            </form>
          </div>

          <div className="clinic-stack">
            <div className="card">
              <h3 className="card-title">بيانات عيادة سوهاج</h3>
              <div className="info-rows">
                <div className="info-row">
                  <div className="info-row-ico" aria-hidden="true">
                    <PinIcon />
                  </div>
                  <div>
                    <strong>العنوان</strong>
                    <span>{CLINIC_INFO.addressFull}</span>
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row-ico" aria-hidden="true">
                    <ClockIcon />
                  </div>
                  <div>
                    <strong>مواعيد العمل</strong>
                    <span>{CLINIC_INFO.hours}</span>
                  </div>
                </div>

                <div className="info-row">
                  <div className="info-row-ico" aria-hidden="true">
                    <PhoneIcon />
                  </div>
                  <div>
                    <strong>الهاتف والواتساب</strong>
                    <div className="phone-actions">
                      <a href={CLINIC_INFO.phoneHref} dir="ltr" className="phone-link">
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        className="copy-btn"
                        id="copyPhoneBtn"
                        onClick={handleCopyPhone}
                      >
                        {phoneCopied ? 'تم النسخ ✓' : 'نسخ الرقم'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-box">
              <iframe
                className="map-frame"
                title="موقع عيادة د. أدهم الشندويلي على خريطة جوجل"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={CLINIC_INFO.mapEmbedUrl}
              />
              <div className="map-footer">
                <span>{CLINIC_INFO.addressShort}</span>
                <a
                  className="btn btn-outline btn-sm"
                  href={CLINIC_INFO.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  فتح في Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
