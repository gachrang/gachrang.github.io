/* گچرنگ – اسکریپت عمومی: منوی موبایل، فیلتر دسته‌بندی، پخش ویدئوی یوتیوب */
(function () {
  'use strict';

  // ---------- منوی موبایل ----------
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
    }
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 860) setOpen(false);
    });
  }

  // ---------- فیلتر دسته‌بندی در صفحه‌ی محصولات ----------
  var filters = document.querySelector('[data-filters]');
  var grid = document.querySelector('[data-filter-grid]');
  if (filters && grid) {
    var chips = filters.querySelectorAll('[data-filter]');
    var items = grid.querySelectorAll('[data-category]');
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      var value = btn.getAttribute('data-filter');
      chips.forEach(function (c) { c.classList.toggle('is-active', c === btn); });
      items.forEach(function (it) {
        it.hidden = !(value === '*' || it.getAttribute('data-category') === value);
      });
    });
  }

  // ---------- پخش ویدئوی یوتیوب در کارت‌ها (بارگذاری تنبل) ----------
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-yt]');
    if (!btn) return;
    var id = btn.getAttribute('data-yt');
    var title = btn.getAttribute('data-title') || 'ویدئو';
    var box = btn.parentNode;
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
    iframe.title = title;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    box.replaceChild(iframe, btn);
  });
})();
