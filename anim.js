// Entrada dos blocos ao rolar a página. Sem JavaScript, tudo aparece normalmente.
(() => {
  if (!('IntersectionObserver' in window)) return;
  const itens = document.querySelectorAll('section:not(.hero) h2, .sub, .card, .passos li, .bairros li, details, .chamada p, .chamada .btn');
  const io = new IntersectionObserver(entradas => {
    let n = 0;
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      const passo = el.matches('.bairros li') ? 30 : 70;
      el.style.transitionDelay = Math.min(n++ * passo, 420) + 'ms';
      el.classList.add('visivel');
      io.unobserve(el);
      // remove as classes no fim para não interferir no efeito de passar o mouse
      el.addEventListener('transitionend', function fim(ev) {
        if (ev.target !== el || ev.propertyName !== 'opacity') return;
        el.classList.remove('surge', 'visivel');
        el.style.transitionDelay = '';
        el.removeEventListener('transitionend', fim);
      });
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  itens.forEach(el => { el.classList.add('surge'); io.observe(el); });
})();
