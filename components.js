/**
 * Omega World Travel - Reusable Components
 * @version 1.0.4
 * Fix: Active parent link detection for subpages (e.g., /destinations/tours.html)
 */

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    logoSrc: 'https://www.omegaworldtravel.com/images/logo.png',
    logoAlt: 'Omega World Travel Logo',
    companyName: 'OMEGA WORLD TRAVEL',
    phone: '800-756-6342',
    tagline: 'Leisure Travel Experts',
    currentYear: new Date().getFullYear()
  };

  const destinationUrl = '/destinations/tours.html';

  // Navigation structure
  const NAV_ITEMS = [
    { href: '/index.html', text: 'HOME', ariaLabel: 'Go to home page' },
    { href: '/cruises.html', text: 'CRUISES', ariaLabel: 'Browse cruise packages' },
    { href: '/hotels.html', text: 'HOTELS', ariaLabel: 'Find hotels' },
    { 
      href: 'https://www.viator.com/?pid=P00039899&mcid=42383&medium=link', 
      text: 'LOCAL ATTRACTIONS', 
      ariaLabel: 'Discover local attractions',
      newTab: true 
    },
    { 
      href: '/destinations.html', 
      text: 'DESTINATIONS', 
      ariaLabel: 'Explore destinations',
      dropdown: [
        { href: `${destinationUrl}#usa`, text: 'United States Tours' },
        { href: `${destinationUrl}#canada`, text: 'Canada Tours' },
        { href: `${destinationUrl}#europe`, text: 'Europe Tours' },
        { href: `${destinationUrl}#south&center-america`, text: 'South America Tours' },
        { href: `${destinationUrl}#australia&newzeland`, text: 'Australia & New Zealand' },
        { href: `${destinationUrl}#africa`, text: 'Africa Safari Tours' },
        { href: `${destinationUrl}#asia`, text: 'Asia Tours' },
        { href: `${destinationUrl}#middle-east`, text: 'Middle East Tours' },
        { href: `${destinationUrl}#all-destinations`, text: 'See All Destinations' }
      ]
    },
    { href: '/contact.html', text: 'CONTACT', ariaLabel: 'Contact us' },
  ];

  /**
   * Generate navigation HTML
   */
  function generateNavigation() {
    return NAV_ITEMS.map(item => {
      if (item.dropdown) {
        const dropdownItems = item.dropdown.map(subItem => {
          const targetAttr = subItem.newTab ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `<li><a href="${subItem.href}" aria-label="${subItem.text}"${targetAttr}>${subItem.text}</a></li>`;
        }).join('');
        
        return `
          <li class="dropdown">
            <a href="${item.href}" aria-label="${item.ariaLabel}" aria-haspopup="true" aria-expanded="false">
              ${item.text} <span aria-hidden="true">▾</span>
            </a>
            <ul class="dropdown-menu" role="menu">
              ${dropdownItems}
            </ul>
          </li>
        `;
      }
      
      const targetAttr = item.newTab ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<li><a href="${item.href}" aria-label="${item.ariaLabel}"${targetAttr}>${item.text}</a></li>`;
    }).join('');
  }

  /**
   * Header template
   */
  const headerHTML = `
    <header>
      <div class="top-header">
        <div class="logo-section">
          <img src="${CONFIG.logoSrc}" 
               alt="${CONFIG.logoAlt}" 
               class="logo"
               width="50"
               height="50"
               loading="eager">
          <span class="company-name">${CONFIG.companyName}</span>
        </div>
        <div class="contact-section">
          <p>${CONFIG.tagline}</p>
          <a href="tel:${CONFIG.phone.replace(/-/g, '')}" class="phone" aria-label="Call ${CONFIG.phone}">
            ${CONFIG.phone}
          </a>
        </div>
      </div>

      <nav class="navbar" role="navigation" aria-label="Main navigation">
        <ul role="menubar">
          ${generateNavigation()}
        </ul>
      </nav>
    </header>
  `;

  /**
   * Footer template
   */
  const footerHTML = `
    <footer>
      <div class="footer-content">
        <p>&copy; ${CONFIG.currentYear} ${CONFIG.companyName}. All rights reserved.</p>
        <nav class="footer-nav" aria-label="Footer navigation">
          <a href="/privacy.html">Privacy Policy</a>
          <a href="/terms.html">Terms of Service</a>
          <a href="/sitemap.html">Sitemap</a>
        </nav>
      </div>
    </footer>
  `;

  /**
   * Set active navigation link based on current page
   */
  function setActiveNavLink() {
    try {
      const currentPath = window.location.pathname;
      const navLinks = document.querySelectorAll('.navbar > ul > li > a');

      navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');

        // 1. Exact page match
        if (currentPath === linkHref) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }

        // 2. Handle subpages (e.g., /destinations/tours.html should activate /destinations.html)
        else if (
          linkHref !== '/' &&
          currentPath.startsWith(linkHref.replace('.html', '')) // removes .html → matches parent folder
        ) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }

        // 3. Special case for index
        else if (currentPath === '/' && linkHref === '/index.html') {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }
      });
    } catch (error) {
      console.error('Error setting active nav link:', error);
    }
  }

  /**
   * Initialize hover-only dropdowns
   */
  function initializeDropdowns() {
    const dropdownItems = document.querySelectorAll('.dropdown');
    
    dropdownItems.forEach(dropdown => {
      const link = dropdown.querySelector('a');
      const menu = dropdown.querySelector('.dropdown-menu');
      if (!link || !menu) return;
      
      dropdown.addEventListener('mouseenter', () => {
        menu.style.display = 'block';
        link.setAttribute('aria-expanded', 'true');
      });
      
      dropdown.addEventListener('mouseleave', () => {
        menu.style.display = 'none';
        link.setAttribute('aria-expanded', 'false');
      });
      
      // Keyboard support
      link.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const isVisible = menu.style.display === 'block';
          menu.style.display = isVisible ? 'none' : 'block';
          link.setAttribute('aria-expanded', !isVisible);
          if (!isVisible) menu.querySelector('a')?.focus();
        } else if (e.key === 'Escape') {
          menu.style.display = 'none';
          link.setAttribute('aria-expanded', 'false');
        }
      });

      menu.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          menu.style.display = 'none';
          link.setAttribute('aria-expanded', 'false');
          link.focus();
        }
      });
    });
  }

  /**
   * Lazy load images
   */
  function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
      const images = document.querySelectorAll('img[data-src]');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
          }
        });
      });
      images.forEach(img => observer.observe(img));
    }
  }

  /**
   * Initialize components
   */
  function init() {
    try {
      const headerElement = document.getElementById('header');
      const footerElement = document.getElementById('footer');

      if (headerElement) headerElement.innerHTML = headerHTML;
      if (footerElement) footerElement.innerHTML = footerHTML;

      setActiveNavLink();
      initializeDropdowns();
      initializeLazyLoading();

      window.dispatchEvent(new CustomEvent('omegaComponentsLoaded'));

    } catch (error) {
      console.error('Error initializing components:', error);
    }
  }

  // Initialize when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose API
  window.OmegaComponents = {
    version: '1.0.4',
    config: CONFIG,
    reinitialize: init
  };

})();
