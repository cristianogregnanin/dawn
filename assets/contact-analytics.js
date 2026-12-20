(() => {
  function publish(name, details) {
    if (window.Shopify?.customerPrivacy?.analyticsProcessingAllowed?.() !== true) return;
    window.Shopify.analytics?.publish(name, {
      page_type: document.body.dataset.contactPageType,
      product_handle: document.body.dataset.contactProduct || undefined,
      ...details,
    });
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;

    if (link.hash === '#MyContactForm' && link.pathname === location.pathname) {
      publish('guide_contact_opened', { channel: 'form' });
    } else if (link.protocol === 'tel:') {
      publish('guide_contact_opened', { channel: 'phone' });
    } else if (['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(link.hostname)) {
      publish('guide_contact_opened', { channel: 'whatsapp' });
    } else if (link.closest('[data-guided-activity-link]')) {
      publish('guide_article_activity_opened', { activity_path: link.pathname });
    }
  });

  if (
    document.querySelector('[data-guide-contact-success]') &&
    performance.getEntriesByType('navigation')[0]?.type === 'navigate'
  ) {
    publish('guide_contact_submitted', { channel: 'form' });
  }
})();
