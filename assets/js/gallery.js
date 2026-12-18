/* گچرنگ – گالری ترکیبی محصول: تصویر، ویدئوی mp4، یوتیوب + لایت‌باکس + سوایپ
   همه‌ی آیتم‌ها از data-attributeهایی می‌آیند که قالب از front matter محصول می‌سازد؛
   برای افزودن/حذف آیتم نیازی به ویرایش این فایل نیست. */
(function () {
  'use strict';

  var NEXT_LABEL = 'مورد بعدی';
  var PREV_LABEL = 'مورد قبلی';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function ytThumb(it) {
    return it.poster || 'https://i.ytimg.com/vi/' + encodeURIComponent(it.id) + '/hqdefault.jpg';
  }

  // نمایش یک آیتم داخل یک جعبه
  function render(box, it) {
    box.innerHTML = '';
    if (it.type === 'video') {
      var v = document.createElement('video');
      v.controls = true;
      v.playsInline = true;
      v.preload = 'metadata';
      if (it.poster) v.poster = it.poster;
      v.src = it.src;
      v.setAttribute('aria-label', it.alt || '');
      box.appendChild(v);
    } else if (it.type === 'youtube') {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'yt-poster';
      b.setAttribute('aria-label', 'پخش ویدئو');
      b.innerHTML = '<img src="' + esc(ytThumb(it)) + '" alt="' + esc(it.alt) + '"><span class="play-icon" aria-hidden="true"></span>';
      b.addEventListener('click', function () {
        box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(it.id) +
          '?autoplay=1&rel=0" title="' + esc(it.alt) +
          '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      });
      box.appendChild(b);
    } else {
      var img = document.createElement('img');
      img.src = it.src;
      img.alt = it.alt || '';
      img.decoding = 'async';
      box.appendChild(img);
    }
  }

  // سوایپ: در راست‌به‌چپ، حرکت انگشت به چپ = مورد بعدی
  function onSwipe(el, next, prev) {
    var x0 = null, y0 = null;
    el.addEventListener('touchstart', function (e) {
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      var dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) next(); else prev();
    }, { passive: true });
  }

  var chevronPrev = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var chevronNext = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function openLightbox(items, start, onClose) {
    var idx = start;
    var opener = document.activeElement;
    var el = document.createElement('div');
    el.className = 'lightbox';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'نمایش بزرگ');
    el.innerHTML =
      '<button type="button" class="lightbox__close" aria-label="بستن">&times;</button>' +
      '<button type="button" class="gallery__nav gallery__nav--prev" aria-label="' + PREV_LABEL + '">' + chevronPrev + '</button>' +
      '<div class="lightbox__view"></div>' +
      '<button type="button" class="gallery__nav gallery__nav--next" aria-label="' + NEXT_LABEL + '">' + chevronNext + '</button>' +
      '<div class="lightbox__count" aria-live="polite"></div>';
    document.body.appendChild(el);
    document.body.classList.add('is-locked');

    var view = el.querySelector('.lightbox__view');
    var count = el.querySelector('.lightbox__count');
    var many = items.length > 1;

    function show(i) {
      idx = (i + items.length) % items.length;
      render(view, items[idx]);
      count.textContent = many ? (idx + 1) + ' / ' + items.length : '';
    }
    function next() { if (many) show(idx + 1); }
    function prev() { if (many) show(idx - 1); }
    function close() {
      document.removeEventListener('keydown', onKey);
      document.body.removeChild(el);
      document.body.classList.remove('is-locked');
      if (onClose) onClose(idx);
      if (opener && opener.focus) opener.focus();
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') next();   // راست‌به‌چپ
      else if (e.key === 'ArrowRight') prev();
    }

    if (!many) {
      el.querySelector('.gallery__nav--prev').style.display = 'none';
      el.querySelector('.gallery__nav--next').style.display = 'none';
    }
    el.querySelector('.lightbox__close').addEventListener('click', close);
    el.querySelector('.gallery__nav--prev').addEventListener('click', prev);
    el.querySelector('.gallery__nav--next').addEventListener('click', next);
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    document.addEventListener('keydown', onKey);
    onSwipe(el, next, prev);
    show(idx);
    el.querySelector('.lightbox__close').focus();
  }

  function init(root) {
    var btns = [].slice.call(root.querySelectorAll('[data-item]'));
    var view = root.querySelector('[data-view]');
    if (!btns.length || !view) return;

    var items = btns.map(function (b) {
      var d = b.dataset;
      return { type: d.type, src: d.src, poster: d.poster, id: d.id, alt: d.alt };
    });
    var idx = 0;

    if (items.length < 2) root.classList.add('is-single');

    function show(i) {
      idx = (i + items.length) % items.length;
      render(view, items[idx]);
      btns.forEach(function (b, k) {
        b.classList.toggle('is-active', k === idx);
        b.setAttribute('aria-current', k === idx ? 'true' : 'false');
      });
      var active = btns[idx];
      if (active && active.scrollIntoView && items.length > 1) {
        active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }
    function next() { show(idx + 1); }
    function prev() { show(idx - 1); }

    btns.forEach(function (b, k) { b.addEventListener('click', function () { show(k); }); });
    root.querySelector('[data-next]').addEventListener('click', next);
    root.querySelector('[data-prev]').addEventListener('click', prev);

    // کلیک روی تصویر اصلی → لایت‌باکس
    view.addEventListener('click', function (e) {
      if (items[idx].type === 'image' && e.target.tagName === 'IMG') {
        openLightbox(items, idx, function (i) { show(i); });
      }
    });

    onSwipe(view, next, prev);

    // کنترل با کیبورد وقتی فوکوس داخل گالری است
    root.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'VIDEO') return;
      if (e.key === 'ArrowLeft') next();
      else if (e.key === 'ArrowRight') prev();
    });

    show(0);
  }

  [].forEach.call(document.querySelectorAll('[data-gallery]'), init);
})();
