import { CLINIC_INFO, NAV_ITEMS } from '../data/clinicData';
import { BrandShieldIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

export default function Header({
  theme,
  onToggleTheme,
  isScrolled,
  activeSection,
  drawerOpen,
  onToggleDrawer,
  onCloseDrawer,
}) {
  return (
    <>
      <header className={`site-header${isScrolled ? ' scrolled' : ''}`} id="siteHeader">
        <div className="container header-inner">
          <a href="#home" className="brand">
            <div className="brand-mark" aria-hidden="true">
              <BrandShieldIcon />
            </div>
            <div className="brand-text">
              <strong>{CLINIC_INFO.doctorName}</strong>
              <span>{CLINIC_INFO.doctorTitle}</span>
            </div>
          </a>

          <nav className="nav-links" id="navLinks" aria-label="التنقل الرئيسي">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.href ? 'active' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn theme-toggle"
              id="themeToggle"
              aria-label="تبديل المظهر"
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
              onClick={onToggleTheme}
            >
              <MoonIcon />
              <SunIcon />
            </button>

            <a href="#book" className="btn btn-primary btn-sm header-cta">
              احجز موعدك
            </a>

            <button
              type="button"
              className="icon-btn menu-toggle"
              id="menuToggle"
              aria-label="فتح القائمة"
              aria-expanded={drawerOpen}
              onClick={onToggleDrawer}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer${drawerOpen ? ' open' : ''}`}
        id="mobileDrawer"
        aria-hidden={!drawerOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={activeSection === item.href ? 'active' : undefined}
            onClick={onCloseDrawer}
          >
            {item.mobileLabel}
          </a>
        ))}
        <a href="#book" className="btn btn-primary" onClick={onCloseDrawer}>
          احجز موعدك الآن
        </a>
      </div>
    </>
  );
}
