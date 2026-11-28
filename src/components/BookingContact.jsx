import { useEffect, useRef, useState } from 'react';
import { BOOKING_OPTIONS, CLINIC_INFO } from '../data/clinicData';
import {
  ClockIcon,
  LockIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppOutlineIcon,
} from './Icons';

function getLocalMinDateTime() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

export default function BookingContact({
  selectedSpecialty,
  onSelectSpecialty,
  nameInputRef,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({ name: false, phone: false });
  const [status, setStatus] = useState({ text: '', isError: false });
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [bookingCopied, setBookingCopied] = useState(false);
  const phoneInputRef = useRef(null);
  const minDateTime = getLocalMinDateTime();

  useEffect(() => {
    if (!phoneCopied) return undefined;
    const timer = setTimeout(() => setPhoneCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [phoneCopied]);

  useEffect(() => {
    if (!bookingCopied) return undefined;
    const timer = setTimeout(() => setBookingCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [bookingCopied]);

  function validateAndBuildMessage() {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    const nameInvalid = trimmedName.length < 2;
    const phoneInvalid = digitsOnly.length < 10 || digitsOnly.length > 15;

    if (nameInvalid || phoneInvalid) {
      setErrors({ name: nameInvalid, phone: phoneInvalid });
      setStatus({
        text: nameInvalid
          ? 'يرجى إدخال اسم المريض أولاً.'
          : 'يرجى إدخال رقم هاتف صحيح (10 أرقام على الأقل).',
        isError: true,
      });
      if (nameInvalid) {
        nameInputRef.current?.focus();
      } else {
        phoneInputRef.current?.focus();
      }
      return null;
    }

    setErrors({ name: false, phone: false });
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
    const message = validateAndBuildMessage();
    if (!message) return;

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

  async function handleCopyBooking() {
    const message = validateAndBuildMessage();
    if (!message) return;

    try {
      await navigator.clipboard.writeText(message);
      setBookingCopied(true);
      setStatus({
        text: 'تم نسخ تفاصيل الحجز إلى الحافظة.',
        isError: false,
      });
    } catch {
      setStatus({
        text: 'تعذر النسخ التلقائي؛ يمكنك الإرسال مباشرة عبر WhatsApp.',
        isError: true,
      });
    }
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
            <div className="form-head">
              <h3 className="card-title">نموذج طلب حجز موعد</h3>
              <p className="form-sub">أدخل البيانات المطلوبة وسيتم تجهيز رسالة الحجز مباشرة.</p>
            </div>
            <form id="bookForm" className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="fName">
                    اسم المريض <span className="field-req" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="fName"
                    name="n"
                    type="text"
                    required
                    aria-invalid={errors.name}
                    className={errors.name ? 'input-error' : undefined}
                    autoComplete="name"
                    placeholder="الاسم ثلاثي"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                      if (status.isError) setStatus({ text: '', isError: false });
                    }}
                  />
                </div>
                <div className="field">
                  <label htmlFor="fPhone">
                    رقم الهاتف <span className="field-req" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={phoneInputRef}
                    id="fPhone"
                    name="p"
                    type="tel"
                    inputMode="tel"
                    required
                    dir="ltr"
                    aria-invalid={errors.phone}
                    className={errors.phone ? 'input-error' : undefined}
                    autoComplete="tel"
                    placeholder="01xxxxxxxxx"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
                      if (status.isError) setStatus({ text: '', isError: false });
                    }}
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
                  <label htmlFor="fDate">الموعد المفضل (اختياري)</label>
                  <input
                    id="fDate"
                    name="d"
                    type="datetime-local"
                    dir="ltr"
                    min={minDateTime}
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
                  rows="3"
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
                  {bookingCopied ? 'تم النسخ ✓' : 'نسخ بيانات الطلب'}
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
