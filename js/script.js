/* ============================================================
   VSCI — shared behaviour across all 6 pages
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  /* ---- mobile nav toggle ---- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      var expanded = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  /* ---- active nav link based on body[data-page] ---- */
  var page = document.body.getAttribute('data-page');
  if (page) {
    document.querySelectorAll('.nav-links a[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === page) a.classList.add('active');
    });
  }

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (o) { o.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ---- gallery lightbox ---- */
  var lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    var lbImg = lightbox.querySelector('img');
    document.querySelectorAll('.gallery-grid figure').forEach(function (fig) {
      fig.addEventListener('click', function () {
        var src = fig.querySelector('img').getAttribute('src');
        lbImg.setAttribute('src', src);
        lightbox.classList.add('open');
      });
    });
    lightbox.addEventListener('click', function () { lightbox.classList.remove('open'); });
  }

  /* ---- admission / contact form -> WhatsApp handoff ---- */
  var waForm = document.querySelector('#enquiryForm');
  if (waForm) {
    waForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = waForm.querySelector('#f_name').value.trim();
      var phone = waForm.querySelector('#f_phone').value.trim();
      var course = waForm.querySelector('#f_course') ? waForm.querySelector('#f_course').value : '';
      var msg = waForm.querySelector('#f_message') ? waForm.querySelector('#f_message').value.trim() : '';

      if (!name || !phone) {
        waForm.querySelector('.form-status').textContent = 'Kripya naam aur phone number bharein.';
        return;
      }
      var text = 'Namaste VSCI, mera naam ' + name + ' hai. Mujhe ' + (course || 'course') + ' ke baare mein jaankari chahiye.';
      if (msg) text += ' Message: ' + msg;
      text += ' (Phone: ' + phone + ')';
      var url = 'https://wa.me/916393040398?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
      waForm.querySelector('.form-status').textContent = 'WhatsApp khul raha hai — bhejne ke liye confirm karein.';
    });
  }

  /* ---- footer year ---- */
  var yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
