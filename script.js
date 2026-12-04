(function () {
  var KEY = 'monocle-theme';
  var body = document.body;
  var saved = localStorage.getItem(KEY);
  if (saved === 'dark' || (!saved && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches)) body.classList.add('dark');

  var NAV = [['About', '/about/'], ['Reserves', '/community-reserves/'], ['Fees', '/network-fees/'], ['Support', '/support/'], ['FAQ', '/faq/'], ['Get Started', '/get-started/'], ['Download', '/download/']];
  var FOOT = {
    'Network': [['About', '/about/'], ['Network Fees', '/network-fees/'], ['Download', '/download/'], ['Get Started', '/get-started/'], ['Haveno', '/haveno/'], ['Canary', '/canary/']],
    'Reserves': [['Community Reserves', '/community-reserves/'], ['Peer Security Reserve', '/peer-security-reserve/'], ['Haveno Network Development Grant', '/haveno-network-development-grant/'], ['Open Source Sustainability Grant', '/open-source-sustainability-grant/']],
    'Policies': [['Policies', '/policies/'], ['Transparency', '/transparency/'], ['Privacy Policy', '/privacy-policy/'], ['Terms of Service', '/terms-of-service/'], ['Dispute Resolution', '/dispute-resolution/']],
    'Community': [['Support', '/support/'], ['FAQ', '/faq/'], ['Donate', '/donate/'], ['Get Involved', '/get-involved/']]
  };
  var links = function (list) { return list.map(function (l) { return '<a href="' + l[1] + '">' + l[0] + '</a>'; }).join(''); };

  document.addEventListener('DOMContentLoaded', function () {
    var h = document.getElementById('site-header');
    if (h) {
      h.outerHTML = '<header class="header"><div class="header-inner">' +
        '<a class="brand" href="/"><img src="/assets/logo.png" alt="" /><span>Monocle<small>NETWORK</small></span></a>' +
        '<nav id="nav" aria-label="Main">' + links(NAV) + '</nav>' +
        '<div class="header-tools"><button id="theme" type="button" aria-pressed="false" aria-label="Toggle dark mode"><span class="theme-icon" aria-hidden="true">☼</span><span class="theme-label">Dark</span></button>' +
        '<button id="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">☰</button></div></div></header>';
    }
    var f = document.getElementById('site-footer');
    if (f) {
      var cols = Object.keys(FOOT).map(function (k) { return '<div><b>' + k + '</b>' + links(FOOT[k]) + '</div>'; }).join('');
      f.outerHTML = '<footer><div class="footer-main"><img src="/assets/footer-logo.png" alt="Monocle Network">' + cols + '</div>' +
        '<div class="footer-bottom"><em><a href="/get-involved/">Get involved</a></em>' +
        '<p class="license">Website content licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p></div></footer>';
    }

    var t = document.getElementById('theme');
    var sync = function () {
      var dark = body.classList.contains('dark');
      t.setAttribute('aria-pressed', dark);
      t.querySelector('.theme-label').textContent = dark ? 'Light' : 'Dark';
      t.querySelector('.theme-icon').textContent = dark ? '☾' : '☼';
    };
    t.addEventListener('click', function () {
      body.classList.toggle('dark');
      localStorage.setItem(KEY, body.classList.contains('dark') ? 'dark' : 'light');
      sync();
    });
    sync();

    var m = document.getElementById('menu'), nav = document.getElementById('nav');
    m.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      m.setAttribute('aria-expanded', open);
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.1 });
      document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    }
  });
})();
