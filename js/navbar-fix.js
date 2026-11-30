(function () {
  function buildMainNav() {
    var nav = document.querySelector('#mainNavbar .navbar-nav.mx-auto');
    if (!nav) return;

    var path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var activeMap = {
      'index.html': 'index.html',
      'robotik-kodlama.html': 'robotik-kodlama.html',
      'teknoloji-blog.html': 'teknoloji-blog.html',
      'sosyal-medya-analiz.html': 'sosyal-medya-analiz.html',
      'sosyal-medya-analiz-demo.html': 'sosyal-medya-analiz.html',
      'webgelistirme.html': 'webgelistirme.html',
      'temalar.html': 'temalar.html',
      'siberguvenik.html': 'siberguvenik.html',
      'scada.html': 'scada.html',
      'fiyatlar.html': 'fiyatlar.html',
      'demo.html': 'demo.html',
      'kodzen-tools.html': 'kodzen-tools.html',
      'iletisim.html': 'iletisim.html',\n      'referans-siteler.html': 'referans-siteler.html',
      'krtzen.html': 'urunler',
      'ai-gis.html': 'urunler',
      'ckmesaj.html': 'urunler',
      'whatsypzck.html': 'urunler',
      'viralbotpro.html': 'urunler',
      'siparis.html': 'urunler'
    };

    var active = activeMap[path] || '';
    var isProducts = active === 'urunler';
    var isSolutions = isProducts || ['robotik-kodlama.html', 'sosyal-medya-analiz.html', 'webgelistirme.html', 'siberguvenik.html', 'scada.html'].includes(path);
    var isResources = ['teknoloji-blog.html', 'temalar.html', 'kodzen-tools.html', 'referans-siteler.html'].includes(path);

    nav.innerHTML = [
      '<li class="nav-item"><a class="nav-link' + (active === 'index.html' ? ' active' : '') + '" href="index.html">Ana Sayfa</a></li>',
      '<li class="nav-item dropdown">',
      '  <a class="nav-link dropdown-toggle' + (isSolutions ? ' active' : '') + '" href="#" data-bs-toggle="dropdown">Çözümler</a>',
      '  <ul class="dropdown-menu">',
      '    <li><h6 class="dropdown-header">Ürünler</h6></li>',
      '    <li><a class="dropdown-item" href="krtzen.html">KRTZEN — AI Müşteri Asistanı</a></li>',
      '    <li><a class="dropdown-item' + (path === 'ai-gis.html' ? ' active' : '') + '" href="ai-gis.html">AI-GIS Infrastructure</a></li>',
      '    <li><a class="dropdown-item' + (path === 'ckmesaj.html' ? ' active' : '') + '" href="ckmesaj.html">CKmesaj</a></li>',
      '    <li><a class="dropdown-item' + (path === 'whatsypzck.html' ? ' active' : '') + '" href="whatsypzck.html">WhatsYpzck</a></li>',
      '    <li><a class="dropdown-item' + (path === 'viralbotpro.html' ? ' active' : '') + '" href="viralbotpro.html">ViralBot Pro</a></li>',
      '    <li><a class="dropdown-item' + (path === 'siparis.html' ? ' active' : '') + '" href="siparis.html">Siparım</a></li>',
      '    <li><hr class="dropdown-divider"></li>',
      '    <li><a class="dropdown-item' + (path === 'webgelistirme.html' ? ' active' : '') + '" href="webgelistirme.html">Web Hizmetleri</a></li>',
      '    <li><a class="dropdown-item' + (path === 'robotik-kodlama.html' ? ' active' : '') + '" href="robotik-kodlama.html">Robotik Kodlama</a></li>',
      '    <li><a class="dropdown-item' + (path === 'sosyal-medya-analiz.html' ? ' active' : '') + '" href="sosyal-medya-analiz.html">Sosyal Medya Analizi</a></li>',
      '    <li><a class="dropdown-item' + (path === 'siberguvenik.html' ? ' active' : '') + '" href="siberguvenik.html">Siber Güvenlik</a></li>',
      '    <li><a class="dropdown-item' + (path === 'scada.html' ? ' active' : '') + '" href="scada.html">SCADA</a></li>',
      '  </ul>',
      '</li>',
      '<li class="nav-item dropdown">',
      '  <a class="nav-link dropdown-toggle' + (isResources ? ' active' : '') + '" href="#" data-bs-toggle="dropdown">Kaynaklar</a>',
      '  <ul class="dropdown-menu">',
      '    <li><a class="dropdown-item' + (path === 'teknoloji-blog.html' ? ' active' : '') + '" href="teknoloji-blog.html">Teknoloji Blogu</a></li>',
      '    <li><a class="dropdown-item' + (path === 'temalar.html' ? ' active' : '') + '" href="temalar.html">Temalar</a></li>',
      '    <li><a class="dropdown-item' + (path === 'kodzen-tools.html' ? ' active' : '') + '" href="kodzen-tools.html">KODZEN Araçları</a></li>',
      '    <li><a class="dropdown-item' + (path === 'referans-siteler.html' ? ' active' : '') + '" href="referans-siteler.html">Referans Siteler</a></li>',
      '  </ul>',
      '</li>',
      '<li class="nav-item"><a class="nav-link' + (path === 'referans-siteler.html' ? ' active' : '') + '" href="referans-siteler.html">Referanslar</a></li>',
      '<li class="nav-item"><a class="nav-link' + (path === 'fiyatlar.html' ? ' active' : '') + '" href="fiyatlar.html">Fiyatlar</a></li>',
      '<li class="nav-item"><a class="nav-link' + (path === 'demo.html' ? ' active' : '') + '" href="demo.html">Demo</a></li>',
      '<li class="nav-item"><a class="nav-link' + (path === 'iletisim.html' ? ' active' : '') + '" href="iletisim.html">İletişim</a></li>'
    ].join('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildMainNav);
  } else {
    buildMainNav();
  }
})();

/* Shared public KRTZEN entry point. */
if (!/\/admin\//.test(location.pathname)) { const s = document.createElement("script"); s.src = "/js/krtzen-integration.js?v=20261115"; s.defer = true; document.head.append(s); }
