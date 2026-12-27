// Las capturas largas (.recorre) se desplazan dentro del celular mientras la página avanza.
{
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const fonos = [...document.querySelectorAll('.recorre')];
  let pedido = false;
  const mover = () => {
    pedido = false;
    if (quieto.matches) return;
    for (const f of fonos) {
      const r = f.getBoundingClientRect(), alto = innerHeight;
      if (r.bottom < 0 || r.top > alto) continue;
      const img = f.firstElementChild;
      // la muestra arranca en su portada y avanza recién cuando el celular ya se ve
      const p = Math.min(1, Math.max(0, (alto * 0.45 - r.top) / (alto * 0.9)));
      img.style.transform = `translateY(${-p * Math.max(0, img.offsetHeight - f.clientHeight)}px)`;
    }
  };
  const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(mover); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  mover();
  const tira = document.querySelector('.tira');
  for (const b of document.querySelectorAll('[data-paso]'))
    b.addEventListener('click', () => tira.scrollBy({ left: b.dataset.paso * tira.clientWidth * 0.7, behavior: quieto.matches ? 'auto' : 'smooth' }));
}
