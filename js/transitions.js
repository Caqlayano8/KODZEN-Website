// KODZEN TEKNOLOJİ — Lightweight page transitions
(function() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const style = document.createElement('style');
  style.textContent = `
    #kodzenPT { position: fixed; inset: 0; z-index: 999999; display: grid; place-items: center;
      background: #080c14; opacity: 0; pointer-events: none; transition: opacity .16s ease; }
    #kodzenPT.on { opacity: 1; pointer-events: all; }
    #kodzenPT span { color: #fff; font: 800 1.5rem/1.2 system-ui,sans-serif; letter-spacing: .18em; }
    #kodzenPT span::after { content: ''; display: block; width: 100%; height: 2px; margin-top: 12px;
      background: #00c4a0; transform-origin: left; animation: kz-progress .16s ease forwards; }
    @keyframes kz-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.id = 'kodzenPT';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = '<span>KODZEN</span>';
  document.body.appendChild(overlay);

  document.addEventListener('click', function(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || url.hash || /\/admin\//.test(url.pathname)) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;
    event.preventDefault();
    overlay.classList.add('on');
    window.setTimeout(function() { window.location.assign(url.href); }, 160);
  });
})();
