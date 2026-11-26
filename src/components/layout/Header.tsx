import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigation, siteConfig } from '../../content/site';
import styles from './Header.module.css';

/**
 * Keep the homepage URL in step with the section in view (/#work, /#skills…,
 * or plain / in the hero). replaceState avoids adding history entries while
 * scrolling and keeps React Router's history state intact.
 */
function syncSectionHash(section: string) {
  const target = section ? `#${section}` : '';
  if (window.location.hash === target) return;
  const url = `${window.location.pathname}${window.location.search}${target}`;
  window.history.replaceState(window.history.state, '', url);
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const isScrollingRef = useRef(false);
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Track active section on scroll
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sectionIds = ['work', 'experience', 'skills', 'contact'];

    const currentSection = () => {
      // Check if at bottom of page
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 100;
      if (atBottom) return 'contact';

      const scrollPosition = window.scrollY + window.innerHeight * 0.3;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const element = document.getElementById(sectionIds[i]);
        if (element && element.offsetTop <= scrollPosition) return sectionIds[i];
      }
      return ''; // still in the hero
    };

    const handleScroll = () => {
      if (isScrollingRef.current) return;
      const section = currentSection();
      setActiveSection(section);
      syncSectionHash(section);
    };

    // Highlight on load, but leave the URL alone so a refreshed /#section
    // isn't overwritten before ScrollManager scrolls to it.
    setActiveSection(currentSection());
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    setIsMenuOpen(false);

    // Smooth-scroll for same-page links. If the section isn't on this page
    // (e.g. on a case study), let the link navigate home; ScrollManager then
    // scrolls to the section.
    if (href.startsWith('/#')) {
      const targetId = href.replace('/#', '');
      const element = document.getElementById(targetId);
      if (element) {
        e.preventDefault();
        // Disable observer while scrolling
        isScrollingRef.current = true;
        setActiveSection(targetId);
        syncSectionHash(targetId);
        element.scrollIntoView({ behavior: 'smooth' });

        // Re-enable observer after scroll completes
        setTimeout(() => {
          isScrollingRef.current = false;
        }, 1000);
      }
    }
  };

  const isActive = (href: string) => {
    const sectionId = href.replace('/#', '');
    return activeSection === sectionId;
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <img src="/logo-96.png" alt="" className={styles.logoImage} />
          <span className={styles.logoText}>{siteConfig.name}</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {navigation.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className={`${styles.navLink} ${isActive(item.href) ? styles.navLinkActive : ''}`}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className={styles.menuButton}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className={styles.menuIcon} data-open={isMenuOpen}>
            <span></span>
            <span></span>
          </span>
        </button>

        {isMenuOpen && (
          <nav
            id="mobile-menu"
            className={styles.mobileNav}
            aria-label="Mobile navigation"
          >
            <ul className={styles.mobileNavList}>
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className={`${styles.mobileNavLink} ${isActive(item.href) ? styles.mobileNavLinkActive : ''}`}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
