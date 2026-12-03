(() => {
  'use strict';

  const { publisherId, slotId } = window.ZEBALLOS_ADS || {};
  if (!/^ca-pub-\d{16}$/.test(publisherId || '') || !/^\d+$/.test(slotId || '')) return;

  const space = document.getElementById('site-ad');
  const content = space?.querySelector('.ad-space-content');
  if (!content) return;

  const ad = document.createElement('ins');
  ad.className = 'adsbygoogle';
  ad.style.display = 'block';
  ad.dataset.adClient = publisherId;
  ad.dataset.adSlot = slotId;
  ad.dataset.adFormat = 'auto';
  ad.dataset.fullWidthResponsive = 'false';
  content.append(ad);
  space.hidden = false;

  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`;
  script.onload = () => { (window.adsbygoogle = window.adsbygoogle || []).push({}); };
  script.onerror = () => { space.hidden = true; };
  document.head.append(script);
})();
