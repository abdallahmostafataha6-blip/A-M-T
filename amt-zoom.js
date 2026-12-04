/*
  A-M-T site: click a screenshot to see it full size.
  Works on every large image in <main> that is not already a link or handled by its own viewer
  (the gallery and the guides have their own).
*/
(function () {
  'use strict';
  var ar = (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0;
  var SKIP = 'a, .gallery, [data-zoom], .tool-icon-panel, .summary-icon, .brand, header, footer';

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    var style = document.createElement('style');
    style.textContent =
      '.amt-zoomable{cursor:zoom-in}' +
      '#amt-zoom{display:none;position:fixed;inset:0;z-index:5000;background:#020b12ee;align-items:center;justify-content:center;padding:24px;cursor:zoom-out}' +
      '#amt-zoom.open{display:flex}' +
      '#amt-zoom img{max-width:96vw;max-height:92vh;object-fit:contain;border-radius:8px;box-shadow:0 20px 60px #000a}' +
      '#amt-zoom button{position:absolute;top:16px;right:18px;width:42px;height:42px;border-radius:50%;border:1px solid #16cce088;background:#071824;color:#f3f8fc;font-size:26px;line-height:1;cursor:pointer}' +
      'body.amt-zoom-open{overflow:hidden}';
    document.head.appendChild(style);

    var box = document.createElement('div');
    box.id = 'amt-zoom';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', ar ? 'معاينة الصورة' : 'Image preview');
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', ar ? 'إغلاق معاينة الصورة' : 'Close image preview');
    var big = document.createElement('img');
    big.alt = '';
    box.appendChild(close);
    box.appendChild(big);
    document.documentElement.appendChild(box);   // outside <body>, so it always covers the screen

    var last = null;
    function hide() {
      box.classList.remove('open');
      document.body.classList.remove('amt-zoom-open');
      big.removeAttribute('src');
      if (last) last.focus();
    }
    function show(img) {
      last = img;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt || '';
      box.classList.add('open');
      document.body.classList.add('amt-zoom-open');
      close.focus();
    }
    box.addEventListener('click', function (e) { if (e.target !== big) hide(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) hide(); });

    function arm(img) {
      if (img.closest(SKIP) || img.dataset.amtZoom) return;
      if ((img.naturalWidth || 0) < 400) return;
      img.dataset.amtZoom = '1';
      img.classList.add('amt-zoomable');
      img.setAttribute('tabindex', '0');
      img.addEventListener('click', function () { show(img); });
      img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(img); } });
    }
    var imgs = document.querySelectorAll('main img');
    for (var i = 0; i < imgs.length; i++) {
      (function (img) {
        if (img.complete) arm(img); else img.addEventListener('load', function () { arm(img); });
      })(imgs[i]);
    }
  });
})();
