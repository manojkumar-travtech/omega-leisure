// analytics.js
window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}

// Load GA script dynamically
(function() {
  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-DYFXJNGBYL';
  document.head.appendChild(gaScript);

  // Initialize
  gtag('js', new Date());
  gtag('config', 'G-DYFXJNGBYL');
})();
