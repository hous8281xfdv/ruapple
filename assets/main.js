(function () {
  var d = document, b = d.body;

  // mobile menu
  var burger = d.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = b.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    d.querySelectorAll('.mmenu a').forEach(function (a) {
      a.addEventListener('click', function () { b.classList.remove('menu-open'); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) b.classList.remove('menu-open');
    });
  }

  // reveal on scroll
  var items = d.querySelectorAll('.rev');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // year
  var y = d.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
